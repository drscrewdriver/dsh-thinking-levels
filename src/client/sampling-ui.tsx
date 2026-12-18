/**
 * Per-model sampling overrides for the taken-over `openai-completions`
 * transport — the missing UI half of `llm-openai-completions.sampling`.
 *
 * Why this block exists: the transport has carried a `sampling` table since
 * 0.4.14 (`temperature` / `topP` / `topK` / `minP`, later
 * `repetitionPenalty` / `presencePenalty`), but the only way to fill it was
 * hand-editing `cordis.patch.yml`. The measured failure that motivated the
 * table (a quantized vLLM endpoint collapsing to a few characters on any
 * `temperature > 0`) is exactly the case a user must be able to fix from the
 * settings card, next to the model it affects.
 *
 * Two rules, both inherited from the transport contract:
 *
 * 1. **`0` is a value.** `temperature: 0` (greedy) and `top_k: 0` /
 *    `min_p: 0` are meaningful, so an empty input means "do not send" and a
 *    literal `0` must survive the round trip. Every parse is
 *    `raw === '' → unset`, never truthiness.
 * 2. **Only taken-over routes are affected.** The transport injects sampling
 *    inside its own dispatch, so the block renders disabled with the reason
 *    spelled out when the route is not taken over.
 *
 * `topK` / `minP` / the two repeat penalties are dropped per wire face by the
 * transport itself (`openai-responses` carries none of them,
 * `anthropic-messages` no `min_p` and no repeat penalties), so this UI writes
 * the value and the transport decides; the hint says so. The repeat penalties
 * are a baseline / floor: the guard only raises them, and a preset must not
 * wipe them.
 * @module dsh-thinking-levels/client/sampling-ui
 */
import { useState } from 'react'
import type { CSSProperties, JSX } from 'react'

/** One route's sampling overrides, as configured (camelCase, transport spelling). */
export interface SamplingEntry {
  temperature?: number
  topP?: number
  topK?: number
  minP?: number
  repetitionPenalty?: number
  presencePenalty?: number
}

/** The six knobs, in display order. */
export const SAMPLING_KEYS = ['temperature', 'topP', 'topK', 'minP', 'repetitionPenalty', 'presencePenalty'] as const

/** One knob name. */
export type SamplingKey = typeof SAMPLING_KEYS[number]

/** Locale keys for the six knob labels. */
const LABEL_KEYS: Record<SamplingKey, string> = {
  temperature: 'card.sampling.temperature',
  topP: 'card.sampling.topP',
  topK: 'card.sampling.topK',
  minP: 'card.sampling.minP',
  repetitionPenalty: 'card.sampling.repetitionPenalty',
  presencePenalty: 'card.sampling.presencePenalty',
}

/** Accepted range per knob — mirrors the transport's own schema bounds. */
const BOUNDS: Record<SamplingKey, { min: number; max: number; integer: boolean }> = {
  temperature: { min: 0, max: 2, integer: false },
  topP: { min: 0, max: 1, integer: false },
  topK: { min: 0, max: 1000, integer: true },
  minP: { min: 0, max: 1, integer: false },
  repetitionPenalty: { min: 1, max: 2, integer: false },
  presencePenalty: { min: 0, max: 2, integer: false },
}

/**
 * Read the transport's `sampling` table, dropping anything that is not a
 * finite number. An unknown key set is impossible (the schema rejects it), but
 * a partially hand-edited row is not, so every value is re-validated here.
 * @param section - the `llm-openai-completions` section snapshot value.
 * @returns the surviving table, keyed by `provider/model` or `provider`.
 */
export function samplingOf(section: { sampling?: unknown }): Record<string, SamplingEntry> {
  const raw = section.sampling
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {}
  const out: Record<string, SamplingEntry> = {}
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    const entry = numericEntry(value)
    if (entry !== undefined) out[key] = entry
  }
  return out
}

/** Copy only the knobs holding a real number (a stray `null` is "unset"). */
function numericEntry(value: unknown): SamplingEntry | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined
  const source = value as Record<string, unknown>
  const next: SamplingEntry = {}
  let found = false
  for (const key of SAMPLING_KEYS) {
    const raw = source[key]
    if (typeof raw === 'number' && Number.isFinite(raw)) {
      next[key] = raw
      found = true
    }
  }
  return found ? next : undefined
}

/**
 * Resolve one model line's effective configuration: the exact
 * `provider/model` key wins, then the provider-wide key — the same two-step
 * the transport performs at dispatch time, so the card shows what will ship.
 * @param table - the parsed `sampling` table.
 * @param providerId - route id, e.g. `local-35`.
 * @param modelId - model id, e.g. `Qwen4-35B-A3B`.
 * @returns the exact entry (undefined when the line has none) and the
 *   provider-level fallback the line inherits (undefined when absent).
 */
export function resolveSamplingEntry(
  table: Record<string, SamplingEntry>,
  providerId: string,
  modelId: string,
): { entry?: SamplingEntry; inherited?: SamplingEntry } {
  const entry = table[`${providerId}/${modelId}`]
  const inherited = table[providerId]
  return {
    ...entry === undefined ? {} : { entry },
    ...inherited === undefined ? {} : { inherited },
  }
}

/**
 * Parse one input's raw text into a knob value.
 * @param key - which knob (bounds + integer rule).
 * @param raw - the trimmed input text.
 * @returns `{ ok: true, value }` with `value: undefined` for the empty input
 *   (clear), or `{ ok: false }` when the text is not an in-range number.
 */
export function parseSamplingValue(
  key: SamplingKey,
  raw: string,
): { ok: true; value: number | undefined } | { ok: false } {
  const text = raw.trim()
  if (text === '') return { ok: true, value: undefined }
  const value = Number(text)
  const bounds = BOUNDS[key]
  if (!Number.isFinite(value)) return { ok: false }
  if (bounds.integer && !Number.isInteger(value)) return { ok: false }
  if (value < bounds.min || value > bounds.max) return { ok: false }
  return { ok: true, value }
}

/** Write one parsed value into a copy of the entry (undefined deletes the knob). */
function withValue(entry: SamplingEntry, key: SamplingKey, value: number | undefined): SamplingEntry {
  const next: SamplingEntry = { ...entry }
  if (value === undefined) delete next[key]
  else next[key] = value
  return next
}

/** Whether an entry still holds at least one knob (empty → the key is dropped). */
function isEmpty(entry: SamplingEntry): boolean {
  return SAMPLING_KEYS.every(key => entry[key] === undefined)
}

/* ── shared row styling (inline; the client bundle stays CSS-free) ───────── */

const fieldLabelStyle: CSSProperties = {
  margin: 0,
  fontSize: '12px',
  lineHeight: '18px',
  color: 'var(--dsw-alias-label-tertiary)',
}

const hintStyle: CSSProperties = {
  margin: '6px 0 0',
  fontSize: '12px',
  lineHeight: '18px',
  color: 'var(--dsw-alias-label-tertiary)',
}

const controlStyle: CSSProperties = {
  background: 'var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.12))',
  color: 'var(--dsw-alias-label-primary, inherit)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '6px',
  padding: '3px 8px',
  fontSize: '12px',
  lineHeight: '18px',
}

const errorStyle: CSSProperties = {
  margin: 0,
  fontSize: '12px',
  lineHeight: '18px',
  color: 'var(--dsw-alias-danger, #e5484d)',
}

/** Two one-click presets measured against the known-bad endpoint (README §sampling). */
const PRESETS: readonly { key: string; entry: SamplingEntry }[] = [
  // Greedy: the only setting repeatedly verified stable on the NVFP4 endpoint.
  { key: 'card.sampling.presetGreedy', entry: { temperature: 0 } },
  // Keep sampling but stay off the broken path (top_p/top_k=20 do NOT rescue it).
  { key: 'card.sampling.presetMinP', entry: { temperature: 0.7, minP: 0.05 } },
]

/**
 * The sampling editor for one model line.
 * @param props - the model's route id, resolved values, write fence, copy, and
 *   the commit callback (undefined = clear the line's entry).
 * @returns the sampling block.
 */
export function SamplingSection(props: {
  providerId: string
  modelId: string
  /** The exact `provider/model` entry, when the line has one. */
  entry: SamplingEntry | undefined
  /** The provider-wide fallback the line inherits (display only). */
  inherited: SamplingEntry | undefined
  /** The route is taken over — sampling is injected only there. */
  active: boolean
  readonly: boolean
  t: (key: string) => string
  onCommit: (next: SamplingEntry | undefined) => void
}): JSX.Element {
  const { entry, inherited, active, readonly, t, onCommit } = props
  // Only the values the user is currently typing live here; everything else is
  // derived from the committed entry, so an optimistic write shows immediately.
  const [edits, setEdits] = useState<Partial<Record<SamplingKey, string>>>({})
  const [errors, setErrors] = useState<Partial<Record<SamplingKey, string>>>({})
  const disabled = readonly || !active
  const current: SamplingEntry = entry ?? {}

  /** Display text for one knob: the local edit, else the committed value. */
  const displayOf = (key: SamplingKey): string => {
    const edit = edits[key]
    if (edit !== undefined) return edit
    const value = current[key]
    return value === undefined ? '' : String(value)
  }

  /** Commit one knob (blur / Enter); an empty box clears it. */
  const commit = (key: SamplingKey): void => {
    if (disabled) return
    const raw = displayOf(key)
    const parsed = parseSamplingValue(key, raw)
    if (!parsed.ok) {
      setErrors(state => ({ ...state, [key]: t('card.sampling.invalid') }))
      return
    }
    setErrors(state => {
      const next = { ...state }
      delete next[key]
      return next
    })
    setEdits(state => {
      const next = { ...state }
      delete next[key]
      return next
    })
    const next = withValue(current, key, parsed.value)
    onCommit(isEmpty(next) ? undefined : next)
  }

  /**
   * Write one preset. Presets replace only temperature / minP: a configured
   * repeat-penalty baseline is preserved, so clicking "greedy" or "keep
   * sampling" never silently wipes the anti-loop floor.
   */
  const applyPreset = (preset: SamplingEntry): void => {
    if (disabled) return
    const next: SamplingEntry = { ...preset }
    if (current.repetitionPenalty !== undefined) next.repetitionPenalty = current.repetitionPenalty
    if (current.presencePenalty !== undefined) next.presencePenalty = current.presencePenalty
    setEdits({})
    setErrors({})
    onCommit(next)
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <p style={fieldLabelStyle}>{t('card.sampling.title')}</p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end', margin: '4px 0 0' }}>
        {SAMPLING_KEYS.map(key => {
          const bounds = BOUNDS[key]
          return (
            <label key={key} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={fieldLabelStyle}>{t(LABEL_KEYS[key])}</span>
              <input
                type="text"
                inputMode="decimal"
                value={displayOf(key)}
                disabled={disabled}
                placeholder={inherited?.[key] === undefined
                  ? t('card.sampling.placeholder')
                  : String(inherited[key])}
                title={`${bounds.min}–${bounds.max}`}
                style={{ ...controlStyle, width: '84px' }}
                onChange={(event) => {
                  const value = event.currentTarget.value
                  setEdits(state => ({ ...state, [key]: value }))
                }}
                onBlur={() => commit(key)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') event.currentTarget.blur()
                }}
              />
            </label>
          )
        })}
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            setEdits({})
            setErrors({})
            onCommit(undefined)
          }}
          style={{
            ...controlStyle,
            cursor: disabled ? 'default' : 'pointer',
            opacity: disabled ? 0.5 : 1,
          }}
        >
          {t('card.sampling.clear')}
        </button>
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
        {PRESETS.map(preset => (
          <button
            key={preset.key}
            type="button"
            disabled={disabled}
            onClick={() => applyPreset(preset.entry)}
            style={{
              ...controlStyle,
              padding: '2px 8px',
              cursor: disabled ? 'default' : 'pointer',
              opacity: disabled ? 0.5 : 1,
            }}
          >
            {t(preset.key)}
          </button>
        ))}
      </div>
      {SAMPLING_KEYS.some(key => errors[key] !== undefined)
        ? <p style={{ ...errorStyle, marginTop: '6px' }}>{t('card.sampling.invalid')}</p>
        : null}
      <p style={hintStyle}>
        {active ? t('card.sampling.hint') : t('card.sampling.inactive')}
      </p>
      {active && inherited !== undefined && entry === undefined
        ? <p style={hintStyle}>{t('card.sampling.inherited')}</p>
        : null}
    </div>
  )
}
