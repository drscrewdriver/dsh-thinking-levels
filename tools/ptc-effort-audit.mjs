#!/usr/bin/env node
/**
 * PTC effort audit — read DSH session logs and answer three questions:
 *
 * 1. What work did each `run_code` (PTC) step actually do?
 *    Inner sub-calls live in `tool/ptc-dispatch` events, which the
 *    dsh-thinking-levels auto scheduler never reads — so in PTC mode `auto`
 *    always resolves to the `high` hub. This script reconstructs the work
 *    profile per step from the log instead.
 * 2. What thinking was actually paid for that step? (`usage.reasoningTokens`
 *    where the route reports it, otherwise the length of the `reasoning`
 *    content block — available on ~74% of steps).
 * 3. Where was effort over-provisioned? Cross-tabulate matched work
 *    signatures (e.g. "single cheap action, no error") against the level that
 *    went out, per provider/model, and simulate the level a PTC-aware
 *    scheduler would have picked.
 *
 * Usage:
 *   node tools/ptc-effort-audit.mjs [sessionsRoot] [--json]
 *   default sessionsRoot: $DSH_HOME/sessions (else ~/.dsh/sessions)
 *
 * Read-only. No plugin code is imported (the classifier is mirrored here so
 * this keeps working when the scheduler's policy changes).
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'

const ZSTD_MAGIC = 0xFD2FB528

/** Locate concatenated Zstandard frames without decompressing their blocks. */
function scanZstdFrames(buffer) {
  const frames = []
  let offset = 0
  while (offset < buffer.length) {
    const start = offset
    if (buffer.length - offset < 4) return frames
    if (buffer.readUInt32LE(offset) !== ZSTD_MAGIC) return frames
    offset += 4
    if (offset === buffer.length) return frames
    const descriptor = buffer.readUInt8(offset)
    offset += 1
    if ((descriptor & 0x18) !== 0) return frames
    const contentSizeFlag = descriptor >>> 6
    const singleSegment = (descriptor & 0x20) !== 0
    const checksum = (descriptor & 0x04) !== 0
    const dictionaryFlag = descriptor & 0x03
    const dictionaryBytes = dictionaryFlag === 3 ? 4 : dictionaryFlag
    const contentSizeBytes = contentSizeFlag === 0 ? (singleSegment ? 1 : 0) : 1 << contentSizeFlag
    const remainingHeaderBytes = (singleSegment ? 0 : 1) + dictionaryBytes + contentSizeBytes
    if (buffer.length - offset < remainingHeaderBytes) return frames
    offset += remainingHeaderBytes
    for (;;) {
      if (buffer.length - offset < 3) return frames
      const blockHeader = buffer.readUIntLE(offset, 3)
      offset += 3
      const lastBlock = (blockHeader & 1) !== 0
      const blockType = (blockHeader >>> 1) & 0x03
      const blockSize = blockHeader >>> 3
      if (blockType === 0x03) return frames
      const payloadBytes = blockType === 0x01 ? 1 : blockSize
      if (buffer.length - offset < payloadBytes) return frames
      offset += payloadBytes
      if (lastBlock) break
    }
    if (checksum) {
      if (buffer.length - offset < 4) return frames
      offset += 4
    }
    frames.push({ start, end: offset })
  }
  return frames
}

function readLog(file) {
  const raw = fs.readFileSync(file)
  if (file.endsWith('.jsonl')) return raw.toString('utf8')
  const parts = []
  for (const frame of scanZstdFrames(raw)) {
    try { parts.push(zlib.zstdDecompressSync(raw.subarray(frame.start, frame.end))) } catch { /* torn frame */ }
  }
  return Buffer.concat(parts).toString('utf8')
}

function walk(dir, acc = []) {
  let entries
  try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return acc }
  for (const entry of entries) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(p, acc)
    else if (entry.name.startsWith('session.') && (entry.name.endsWith('.jsonl.zstd') || entry.name.endsWith('.jsonl'))) acc.push(p)
  }
  return acc
}

// ---- mirrored classifier (src/thinking-level.ts) -------------------------
const SIMPLE_TOOL_RE = /^(?:fs|bash|terminal|shell|pwsh|cmd|sh|code|text|todo|job|skill|read|list|search|write|grep|glob|edit|ls|cat|rm|mv|cp|touch|mkdir|pwd|head|tail)(?:_|$)/i
const TOOL_NAMESPACE_RE = /^(?:ops_)+/i
const HEAVY_ARGS = 800
const SAMPLE_WINDOW = 8
const CONTAINER_TOOLS = new Set(['run_code'])

const isSimpleName = name => SIMPLE_TOOL_RE.test(name.replace(TOOL_NAMESPACE_RE, ''))
const isSimple = s => isSimpleName(s.name) && s.argsSize < HEAVY_ARGS
const argsSizeOf = a => (typeof a === 'string' ? a.length : 0)
const textLenOf = content => Array.isArray(content)
  ? content.reduce((n, b) => n + (typeof b?.text === 'string' ? b.text.length : 0), 0)
  : 0
const q = (arr, p) => {
  if (arr.length === 0) return 0
  const sorted = [...arr].sort((a, b) => a - b)
  return sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))]
}
const kb = n => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(Math.round(n)))
const pct = (n, d) => `${(n / Math.max(1, d) * 100).toFixed(0)}%`

// ---- fold ----------------------------------------------------------------
/** One PTC step: what the program did + what thinking it cost. */
function foldFile(file) {
  const events = []
  for (const line of readLog(file).split('\n')) {
    if (!line) continue
    try { events.push(JSON.parse(line)) } catch { /* torn tail line */ }
  }
  const hasPtc = events.some(e => e.type === 'tool/ptc-dispatch')
  if (!hasPtc) return { ptc: false, steps: [] }

  let turn = 0
  let step = 0
  let effort = null
  let provider = null
  let model = null
  let requestsInTurn = 0
  const steps = new Map()

  const stepAt = key => {
    let s = steps.get(key)
    if (s === undefined) {
      s = { calls: [], inner: [], thinkingChars: 0, reasoning: 0, usageReported: false, requestsInTurn: null }
      steps.set(key, s)
    }
    return s
  }

  for (const ev of events) {
    const d = ev.data ?? {}
    if (ev.type === 'turn/start') { requestsInTurn = 0; continue }
    if (ev.type === 'step/start') { turn = d.turn; step = d.step; continue }
    if (ev.type === 'request/header') {
      const cfg = d.header?.config ?? {}
      effort = cfg.reasoningEffort ?? null
      provider = cfg.provider ?? provider
      model = cfg.model ?? model
      continue
    }
    const key = `${turn}:${step}`
    if (ev.type === 'assistant/message') {
      const s = stepAt(key)
      const usage = d.usage ?? {}
      if (!s.usageReported && s.reasoning === 0) {
        s.reasoning = Number(usage.reasoningTokens ?? 0)
        s.usageReported = usage.reasoningTokens !== undefined
      }
      const blocks = Array.isArray(d.message?.content) ? d.message.content : []
      s.thinkingChars += blocks.filter(b => b?.type === 'reasoning').reduce((n, b) => n + (b.text?.length ?? 0), 0)
      s.effort = effort
      s.provider = provider
      s.model = model
      s.requestsInTurn = requestsInTurn++
      continue
    }
    if (ev.type === 'tool/call') {
      const s = stepAt(key)
      s.calls.push({ name: d.name, argsSize: argsSizeOf(d.arguments), isError: d.error != null })
      if (s.effort === undefined) { s.effort = effort; s.provider = provider; s.model = model }
      continue
    }
    if (ev.type === 'tool/ptc-dispatch') {
      const s = stepAt(key)
      s.inner.push({ name: d.name, argsSize: argsSizeOf(d.arguments), isError: d.isError === true, outLen: textLenOf(d.content) })
      if (s.effort === undefined) { s.effort = effort; s.provider = provider; s.model = model }
    }
  }

  const out = []
  for (const [key, s] of steps) {
    if (s.inner.length === 0) continue
    const program = s.calls
      .filter(c => c.name === 'run_code')
      .reduce((n, c) => n + c.argsSize, 0)
    out.push({
      session: path.basename(path.dirname(file)),
      key,
      provider: s.provider ?? null,
      model: s.model ?? null,
      effort: s.effort ?? null,
      thinkingChars: s.thinkingChars,
      reasoning: s.reasoning,
      usageReported: s.usageReported,
      actions: s.inner.length,
      distinctTools: new Set(s.inner.map(c => c.name)).size,
      simpleRatio: s.inner.filter(isSimple).length / s.inner.length,
      errors: s.inner.filter(c => c.isError).length,
      innerOut: s.inner.reduce((n, c) => n + c.outLen, 0),
      programSize: program,
      firstOfTurn: s.requestsInTurn === 0,
      // "cheap" = every sub-call was a small deterministic op that succeeded
      cheap: s.inner.every(c => isSimple(c) && !c.isError),
      innerSamples: s.inner.map(c => ({ name: c.name, argsSize: c.argsSize })),
    })
  }
  return { ptc: true, steps: out }
}

/** Mirror of the plugin's current scheduler (thinking-level.ts `scheduleEffort`). */
function scheduleEffort(samples, { allowDowngrade = true, allowUpgrade = false, failure } = {}) {
  if (samples.length === 0) return 'high'
  const ratio = samples.filter(isSimple).length / samples.length
  const heaviest = samples.reduce((m, c) => Math.max(m, c.argsSize), 0)
  if (failure !== undefined && (failure.repeatFailures > 0 || failure.turnErrored)) {
    if (failure.repeatFailures >= 2 && allowUpgrade) return 'max'
    return 'high'
  }
  if (ratio >= 0.75 && allowDowngrade) return 'low'
  if (heaviest >= HEAVY_ARGS * 4 && allowUpgrade) return 'max'
  return 'high'
}

// ---- report --------------------------------------------------------------
const argv = process.argv.slice(2)
const asJson = argv.includes('--json')
const root = argv.find(a => !a.startsWith('--'))
  ?? (process.env.DSH_HOME
    ? path.join(process.env.DSH_HOME, 'sessions')
    : path.join(os.homedir(), '.dsh', 'sessions'))

const files = walk(root)
if (files.length === 0) {
  console.error(`no session logs under ${root}`)
  process.exit(1)
}

const steps = []
let ptcSessions = 0
for (const file of files) {
  try {
    const folded = foldFile(file)
    if (!folded.ptc) continue
    ptcSessions += 1
    steps.push(...folded.steps)
  } catch { /* unreadable log */ }
}

if (steps.length === 0) {
  console.log(`scanned ${files.length} session logs under ${root}: no PTC (run_code) steps found`)
  process.exit(0)
}

// 1. what level actually went out
const byEffort = new Map()
for (const s of steps) {
  const k = s.effort ?? 'none'
  const bucket = byEffort.get(k) ?? []
  bucket.push(s)
  byEffort.set(k, bucket)
}

// 2. matched work signature: single cheap action
const single = steps.filter(s => s.actions === 1 && s.cheap && s.thinkingChars > 0)
const byRoute = new Map()
for (const s of single) {
  const k = `${s.provider}/${s.effort ?? 'none'}`
  const bucket = byRoute.get(k) ?? []
  bucket.push(s)
  byRoute.set(k, bucket)
}

// 3. scheduler simulation against the ring of PRIOR work
const ringCurrent = []   // what the shipped scheduler sees: run_code as one opaque call
const ringPtc = []       // PTC-aware: the settled inner sub-calls
const shadow = { low: 0, high: 0 }
const aggro = { low: 0, high: 0 }
const policyG = { low: 0, high: 0 }
for (const s of steps) {
  shadow[scheduleEffort(ringCurrent.slice(-SAMPLE_WINDOW), { failure: { repeatFailures: 0, turnErrored: false } })] += 1
  aggro[scheduleEffort(ringPtc.slice(-SAMPLE_WINDOW), { failure: { repeatFailures: 0, turnErrored: false } })] += 1
  // policy G: hub for the first request of a turn and for programs that are
  // not trivially small; low only after an all-cheap, error-free small program.
  policyG[(!s.firstOfTurn && s.cheap && s.programSize <= 600) ? 'low' : 'high'] += 1
  const program = s.programSize
  if (program > 0) {
    ringCurrent.push({ name: 'run_code', argsSize: program })
    if (ringCurrent.length > SAMPLE_WINDOW * 4) ringCurrent.shift()
  }
  for (const c of s.innerSamples) { ringPtc.push(c); if (ringPtc.length > SAMPLE_WINDOW * 4) ringPtc.shift() }
}

const total = steps.length
const cheap = steps.filter(s => s.cheap)

if (asJson) {
  console.log(JSON.stringify({
    root,
    sessions: ptcSessions,
    steps: total,
    effort: Object.fromEntries([...byEffort].map(([k, v]) => [k, v.length])),
    cheapShare: cheap.length / total,
    thinking: { allP50: q(steps.map(s => s.thinkingChars), 0.5), cheapP50: q(cheap.map(s => s.thinkingChars), 0.5) },
    matchedSingleCheap: Object.fromEntries([...byRoute].map(([k, v]) => [k, {
      n: v.length,
      thinkingP50: q(v.map(s => s.thinkingChars), 0.5),
      thinkingP90: q(v.map(s => s.thinkingChars), 0.9),
      reasoningP50: q(v.map(s => s.reasoning).filter(n => n > 0), 0.5),
    }])),
  }, null, 2))
  process.exit(0)
}

console.log(`PTC effort audit — ${root}`)
console.log(`${files.length} session logs scanned, ${ptcSessions} carry PTC activity, ${total} PTC steps\n`)

console.log('1) level actually sent (PTC steps)')
for (const [k, v] of [...byEffort].sort((a, b) => b[1].length - a[1].length)) {
  const c = v.filter(s => s.cheap).length
  console.log(`   ${k.padEnd(6)} n=${String(v.length).padStart(5)}  all-cheap work ${pct(c, v.length).padStart(4)}  thinking p50=${kb(q(v.map(s => s.thinkingChars), 0.5))}`)
}
console.log(`   → ${pct([...byEffort].filter(([k]) => ['high', 'xhigh', 'max'].includes(k)).reduce((n, [, v]) => n + v.length, 0), total)} of PTC steps went out at >= high; ${pct(cheap.length, total)} did only cheap deterministic work`)
console.log(`   → reasoningTokens reported on ${pct(steps.filter(s => s.reasoning > 0).length, total)} of steps; the reasoning-text proxy covers ${pct(steps.filter(s => s.thinkingChars > 0).length, total)}\n`)

console.log('2) thinking paid on a matched signature (single cheap action), by route')
console.log('   route                          n     p50     p90')
for (const [k, v] of [...byRoute].sort((a, b) => b[1].length - a[1].length).filter(([, v]) => v.length >= 20)) {
  console.log(`   ${k.padEnd(28)} ${String(v.length).padStart(5)} ${kb(q(v.map(s => s.thinkingChars), 0.5)).padStart(7)} ${kb(q(v.map(s => s.thinkingChars), 0.9)).padStart(7)}`)
}
console.log('   → compare the same route at low vs high: a flat pair means effort does not set the thinking budget on that transport (over-provisioning costs latency, not tokens); a rising pair means high inflates thinking even on trivial steps\n')

console.log('3) scheduler simulation (samples = prior step\'s work)')
console.log(`   current scheduler (run_code only): high ${pct(shadow.high, total)}, low ${pct(shadow.low, total)}`)
console.log(`   PTC-aware, unguarded (inner calls): high ${pct(aggro.high, total)}, low ${pct(aggro.low, total)}`)
console.log(`   PTC-aware, guarded policy G:       high ${pct(policyG.high, total)}, low ${pct(policyG.low, total)}  [hub for the first request of a turn; low only after an all-cheap program <= 600 B]`)
console.log(`   → ${policyG.low} PTC steps would drop to low; their thinking p50 is ${kb(q(steps.filter(s => !s.firstOfTurn && s.cheap && s.programSize <= 600).map(s => s.thinkingChars), 0.5))} vs ${kb(q(steps.map(s => s.thinkingChars), 0.5))} across all steps`)
console.log('\nnext: `node tools/ptc-effort-audit.mjs --json` for machine-readable output.')
