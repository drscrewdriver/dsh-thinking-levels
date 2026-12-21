/**
 * RS-3 appearance axis: the third axis (runner thumb) — sprite assets, the
 * `auto`/`block`/explicit resolution and the rendered runner/block nodes.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { RUNNERS, ensureRunnerStyle, runnerCss, runnerKeyframes, runnerStyleId } from '../src/client/effort-slider/runners/index.ts'
import { resolveThumb } from '../src/client/effort-slider/thumbs.ts'
import { sliderAppearanceOf } from '../src/client/effort-slider/appearance.ts'
import { WHALE_RUN_STRIP, WHALE_RUN_STRIP_SRC } from '../src/client/whale-mascot.ts'
import { DEFAULT_APPEARANCE, RUNNER_IDS, SLIDER_EFFECTS, SLIDER_THUMBS, type RunnerId, type SliderAppearance } from '../src/slider-appearance.ts'
import { isDeepseekModel } from '../src/client/effort-slider/thumbs.ts'
import { THEMES, resolveTheme } from '../src/client/effort-slider/themes/index.ts'
import { drawMosaic, MOSAIC_THEME, MOSAIC_THEME_ID } from '../src/client/effort-slider/themes/mosaic.tsx'
import { drawNeon, drawNeonBubbles, drawNeonDots, drawNeonStars, neonFlowDotCount, neonFlowEnergy, neonFlowSpeed, NEON_CSS, NEON_THEME, NEON_THEME_ID } from '../src/client/effort-slider/themes/neon.tsx'
import { drawHarness, HARNESS_CSS, HARNESS_THEME, HARNESS_THEME_ID } from '../src/client/effort-slider/themes/harness.tsx'
import type { ThemeDrawState } from '../src/client/effort-slider/themes/types.ts'
import { SLIDER_THEMES } from '../src/slider-appearance.ts'

const t = (key: string): string => key
const STOPS = [{ id: 'auto', name: 'Auto' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }]

// Node environment: the slider and runner stylesheets inject into document.head.
const headChildren: { tag: string; id: string; textContent: string }[] = []
;(globalThis as { document?: unknown }).document = {
  documentElement: { lang: 'en' },
  getElementById: (id: string) => headChildren.find((el) => el.id === id) ?? null,
  createElement: (tag: string) => ({ tag, id: '', textContent: '' }),
  head: { appendChild: (el: { tag: string; id: string; textContent: string }) => { headChildren.push(el) } },
}

interface JsonNode { type: string; props: Record<string, unknown>; children: (JsonNode | string)[] | null }

function walk(node: unknown, visit: (n: JsonNode) => void): void {
  if (node === null || node === undefined || typeof node === 'string') return
  if (Array.isArray(node)) { for (const child of node) walk(child, visit); return }
  const json = node as JsonNode
  visit(json)
  if (Array.isArray(json.children)) walk(json.children, visit)
}

function findAll(root: unknown, pred: (n: JsonNode) => boolean): JsonNode[] {
  const out: JsonNode[] = []
  walk(root, (n) => { if (pred(n)) out.push(n) })
  return out
}

function renderSlider(thumb: Parameters<typeof EffortSlider>[0]['thumb'], theme?: Parameters<typeof EffortSlider>[0]['theme'], appearance?: Parameters<typeof EffortSlider>[0]['appearance']) {
  let tree: ReturnType<typeof create> | undefined
  act(() => {
    tree = create(createElement(EffortSlider, {
      stops: STOPS, value: 'low', thumb, theme, appearance, disabled: false, onCommit: () => {}, t,
    }))
  })
  const json = tree?.toJSON() as unknown as JsonNode
  return { tree, json }
}

describe('effort-slider/runners: 精灵资产表', () => {
  it('十个 runner 齐备且各有内联 PNG data URL', () => {
    expect(Object.keys(RUNNERS)).toEqual([...RUNNER_IDS])
    expect(Object.keys(RUNNERS)).toHaveLength(10)
    for (const id of RUNNER_IDS) {
      const runner = RUNNERS[id]
      expect(runner.src.startsWith('data:image/png;base64,')).toBe(true)
      expect(runner.src.length).toBeGreaterThan(1000)
      expect(runner.frameW).toBe(67)
      expect(runner.frameH).toBe(92)
    }
  })

  it('deepseek 复用 8 帧鲸鱼娘条，其余九个为 16 帧且 PNG ≤45 KB', () => {
    expect(RUNNERS.deepseek.src).toBe(WHALE_RUN_STRIP_SRC)
    expect(RUNNERS.deepseek.frames).toBe(WHALE_RUN_STRIP.frames)
    expect(RUNNERS.deepseek.frames).toBe(8)
    for (const id of RUNNER_IDS.filter((value): value is Exclude<RunnerId, 'deepseek'> => value !== 'deepseek')) {
      expect(RUNNERS[id].frames).toBe(16)
      const payload = Buffer.from(RUNNERS[id].src.split(',')[1] ?? '', 'base64')
      expect(payload.length).toBeLessThanOrEqual(45 * 1024)
      expect(payload.subarray(1, 4).toString('ascii')).toBe('PNG')
    }
  })
})

describe('effort-slider/runners: 动画样式表', () => {
  it('按帧数与条宽生成关键帧、拖动加速与 reduced-motion 冻结', () => {
    const openai = runnerCss('openai')
    // The sprite only steps while motion is live (preview ambient or an active drag); at rest it stays still.
    expect(openai).toContain(`.dsh-tl-zone[data-motion="live"] .dsh-tl-runner-openai { animation: ${runnerKeyframes('openai')} 0.72s steps(16, end) infinite alternate; }`)
    expect(openai).toContain('@keyframes dsh-tl-runner-openai-cycle { from { background-position-x: 0; } to { background-position-x: -536px; } }')
    expect(openai).toContain('.dsh-tl-zone[data-drag="1"] .dsh-tl-runner-openai { animation-duration: 0.42s; transition: none; }')
    expect(openai).toContain('@media (prefers-reduced-motion: reduce) { .dsh-tl-zone[data-motion="live"] .dsh-tl-runner-openai { animation: none; } }')
    expect(openai).not.toContain('\n.dsh-tl-runner-openai { animation:')
    const deepseek = runnerCss('deepseek')
    expect(deepseek).toContain('steps(8, end)')
    expect(deepseek).toContain('background-position-x: -268px;')
  })

  it('每个 runner 的样式只注入一次', () => {
    ensureRunnerStyle('qwen')
    ensureRunnerStyle('qwen')
    expect(headChildren.filter((el) => el.id === runnerStyleId('qwen'))).toHaveLength(1)
    expect(headChildren.find((el) => el.id === 'dsh-thinking-levels-effort-runner-qwen')?.textContent).toContain('dsh-tl-runner-qwen-cycle')
  })
})

describe('effort-slider/thumbs: resolveThumb', () => {
  it('auto 按模型家族匹配九个 runner，永不自动落到 deepseek-winter', () => {
    const cases: [string, RunnerId][] = [
      ['deepseek-v4.1-flash', 'deepseek'],
      ['gpt-5', 'openai'],
      ['claude-sonnet-4', 'claude'],
      ['gemini-2.5-pro', 'gemini'],
      ['grok-4', 'grok'],
      ['kimi-k2', 'kimi'],
      ['glm-4.6', 'glm'],
      ['qwen-max', 'qwen'],
      ['MiniMax-M2', 'minimax'],
    ]
    for (const [modelId, id] of cases) {
      expect(resolveThumb('auto', { provider: 'gateway', modelId, modelName: modelId })).toEqual({ kind: 'runner', id })
    }
  })

  it('auto 走 provider 回退，匹配不到返回方块回退', () => {
    expect(resolveThumb('auto', { provider: 'openai-codex', modelId: 'opaque', modelName: 'Opaque' })).toEqual({ kind: 'runner', id: 'openai' })
    expect(resolveThumb('auto', { provider: 'dashscope', modelId: 'opaque' })).toEqual({ kind: 'runner', id: 'qwen' })
    expect(resolveThumb('auto', { provider: 'unknown', modelId: 'foo-bar', modelName: 'Foo Bar' })).toEqual({ kind: 'block' })
  })

  it('block 对 DeepSeek 同样生效；十个 runner 均可显式指定', () => {
    const deepseek = { provider: 'deepseek', modelId: 'deepseek-v4.1-flash', modelName: 'DeepSeek-V4.1-Flash' }
    expect(resolveThumb('block', deepseek)).toEqual({ kind: 'block' })
    for (const id of RUNNER_IDS) {
      expect(resolveThumb(id, deepseek)).toEqual({ kind: 'runner', id })
    }
    expect(resolveThumb('deepseek-winter', deepseek)).toEqual({ kind: 'runner', id: 'deepseek-winter' })
    expect(SLIDER_THUMBS).toContain('deepseek-winter')
  })
})

describe('effort-slider: runner 与 block 渲染', () => {
  it('十个 runner 各自渲染对应精灵节点、data-thumb 与样式', () => {
    for (const id of RUNNER_IDS) {
      const { tree, json } = renderSlider({ kind: 'runner', id })
      expect(json.props['data-thumb']).toBe(id)
      expect(json.props['data-theme']).toBe('radiation')
      const girls = findAll(json, (n) => typeof n.props.className === 'string' && n.props.className.includes('dsh-tl-girl'))
      expect(girls).toHaveLength(1)
      expect(girls[0]?.props.className).toContain('dsh-tl-run')
      expect(girls[0]?.props.className).toContain(`dsh-tl-runner-${id}`)
      const style = girls[0]?.props.style as Record<string, string>
      const runner = RUNNERS[id]
      expect(style.backgroundImage).toBe(`url(${runner.src})`)
      expect(style.backgroundSize).toBe(`${(runner.frameW * runner.frames) / 2}px ${runner.frameH / 2}px`)
      expect(style.width).toBe(`${runner.frameW / 2}px`)
      expect(style.height).toBe(`${runner.frameH / 2}px`)
      expect(style.backgroundRepeat).toBe('no-repeat')
      const knobs = findAll(json, (n) => n.props.className === 'dsh-tl-knob')
      expect(knobs).toHaveLength(0)
      const sheet = headChildren.find((el) => el.id === `dsh-thinking-levels-effort-runner-${id}`)
      expect(sheet?.textContent).toContain(`@keyframes dsh-tl-runner-${id}-cycle`)
      expect(sheet?.textContent).toContain(`steps(${runner.frames}, end)`)
      act(() => { tree?.unmount() })
    }
  })

  it('block 渲染 28px 圆角方块 KNOB_CLASS，无 runner 节点', () => {
    const { json } = renderSlider({ kind: 'block' })
    expect(json.props['data-thumb']).toBe('block')
    expect(findAll(json, (n) => typeof n.props.className === 'string' && n.props.className.includes('dsh-tl-girl'))).toHaveLength(0)
    const knobs = findAll(json, (n) => n.props.className === 'dsh-tl-knob')
    expect(knobs).toHaveLength(1)
    const style = knobs[0]?.props.style as Record<string, string>
    expect(style.width).toBe('28px')
    expect(style.height).toBe('28px')
    expect(style.borderRadius).toBe('8px')
    expect(headChildren.some((el) => el.id === 'dsh-thinking-levels-effort-runner-block')).toBe(false)
  })

  it('auto 经 resolveThumb 接入：DeepSeek→deepseek、未知→block、provider 回退→openai', () => {
    const deepseek = renderSlider(resolveThumb('auto', { provider: 'deepseek', modelId: 'deepseek-v4.1-flash', modelName: 'DeepSeek-V4.1-Flash' }))
    expect(deepseek.json.props['data-thumb']).toBe('deepseek')
    const block = renderSlider(resolveThumb('auto', { provider: 'unknown', modelId: 'foo-bar' }))
    expect(block.json.props['data-thumb']).toBe('block')
    expect(findAll(block.json, (n) => n.props.className === 'dsh-tl-knob')).toHaveLength(1)
    const openai = renderSlider(resolveThumb('auto', { provider: 'openai-codex', modelId: 'opaque', modelName: 'Opaque' }))
    expect(openai.json.props['data-thumb']).toBe('openai')
  })
})

describe('effort-slider/appearance: sliderAppearanceOf', () => {
  it('从配置快照读出三轴并在缺省/非法时回落默认', () => {
    expect(sliderAppearanceOf(undefined)).toEqual(DEFAULT_APPEARANCE)
    expect(sliderAppearanceOf(null)).toEqual(DEFAULT_APPEARANCE)
    expect(sliderAppearanceOf({ sliderTheme: 'neon', sliderEffect: 'stardust', sliderThumb: 'block' })).toEqual({
      ...DEFAULT_APPEARANCE, sliderTheme: 'neon', sliderEffect: 'stardust', sliderThumb: 'block',
    })
    expect(sliderAppearanceOf({ sliderTheme: 'bogus', sliderThumb: 'openai' })).toEqual({
      ...DEFAULT_APPEARANCE, sliderTheme: 'radiation', sliderEffect: 'none', sliderThumb: 'openai',
    })
  })
})

describe('effort-slider/themes: 主题轴注册与渲染', () => {
  it('注册表按 id 暴露主题、每个已注册主题都在外观模型的合法主题表内', () => {
    expect(Object.keys(THEMES)).toEqual(['radiation', 'mosaic', 'neon', 'harness'])
    expect(MOSAIC_THEME_ID).toBe('mosaic')
    expect(THEMES.mosaic).toBe(MOSAIC_THEME)
    expect(THEMES.mosaic.id).toBe('mosaic')
    expect(THEMES.mosaic.animate).toBe(true)
    expect(typeof THEMES.mosaic.draw).toBe('function')
    expect(THEMES.mosaic.css).toContain('[data-theme="mosaic"]')
    expect(NEON_THEME_ID).toBe('neon')
    expect(THEMES.neon).toBe(NEON_THEME)
    expect(THEMES.neon.id).toBe('neon')
    expect(THEMES.neon.animate).toBe(true)
    expect(typeof THEMES.neon.draw).toBe('function')
    expect(NEON_CSS).toContain('[data-theme="neon"]')
    expect(NEON_CSS).toContain('border-radius: 999px')
    expect(NEON_CSS).toContain('background: #3567ff')
    expect(NEON_CSS).not.toContain('background-color')
    expect(NEON_CSS).toContain('mask-image')
    expect(NEON_CSS).toContain('[data-top="1"] .dsh-tl-neon-wipe')
    for (const id of Object.keys(THEMES)) expect(SLIDER_THEMES).toContain(id)
  })

  it('每个已注册主题都能在 effect=none 下渲染：data-theme 正确、样式表按主题注入一次', () => {
    for (const id of Object.keys(THEMES) as (keyof typeof THEMES)[]) {
      const { tree, json } = renderSlider({ kind: 'runner', id: 'deepseek' }, id)
      expect(json.props.role).toBe('slider')
      expect(json.props['data-theme']).toBe(id)
      expect(json.props['data-thumb']).toBe('deepseek')
      expect(json.props['aria-valuenow']).toBe(1)
      expect(json.props['aria-valuetext']).toBe('Low')
      expect(String(json.props['data-effect'] ?? 'none')).toBe('none')
      expect(findAll(json, (n) => String(n.props.className ?? '').includes('dsh-tl-effect'))).toHaveLength(0)
      const styleId = id === 'radiation' ? 'dsh-thinking-levels-effort-slider' : `dsh-thinking-levels-effort-slider-${id}`
      const sheet = headChildren.find((el) => el.id === styleId)
      expect(sheet?.textContent).toContain('dsh-tl-track')
      // radiation keeps its legacy unscoped sheet; newer themes scope under the zone attribute
      expect(sheet?.textContent).toContain(id === 'radiation' ? '.dsh-tl-flare' : `[data-theme="${id}"]`)
      act(() => { tree?.unmount() })
    }
  })

  it('mosaic 渲染粒子墙 canvas 与像素网格（无 radiation flare/fill），未知主题回退 radiation', () => {
    const { json } = renderSlider({ kind: 'block' }, 'mosaic')
    expect(json.props['data-theme']).toBe('mosaic')
    const dump = JSON.stringify(json)
    expect(dump).toContain('dsh-tl-mosaic-canvas')
    expect(dump).toContain('dsh-tl-mosaic-grid')
    expect(dump).toContain('dsh-tl-track')
    expect(dump).not.toContain('dsh-tl-flare')
    expect(dump).not.toContain('dsh-tl-fill')
    const fallback = renderSlider({ kind: 'block' }, 'bogus' as Parameters<typeof EffortSlider>[0]['theme'])
    expect(fallback.json.props['data-theme']).toBe('radiation')
    expect(resolveTheme('bogus')).toBe(THEMES.radiation)
    expect(resolveTheme('mosaic')).toBe(MOSAIC_THEME)
  })

  it('drawMosaic：档位越高点亮格越多越亮；最高档叠加光束；reduced-motion 冻结时间', () => {
    function paint(index: number, top = false, time = 0, reducedMotion = true) {
      const rects: { x: number; y: number; w: number; h: number; style: string; alpha: number }[] = []
      const state: ThemeDrawState = {
        fraction: index / 4, index, count: 5, top, dragging: false, reducedMotion,
      }
      const gradient = () => { const g = { stops: [] as string[], addColorStop: (_o: number, c: string) => { g.stops.push(c) } }; return g }
      const ctx = {
        fillStyle: '',
        clearRect: () => {},
        createLinearGradient: gradient,
        fillRect(x: number, y: number, w: number, h: number) {
          const m = /rgba\([^)]*?,\s*([0-9.]+)\)/.exec(String(ctx.fillStyle))
          rects.push({ x, y, w, h, style: String(ctx.fillStyle), alpha: m ? Number(m[1]) : 1 })
        },
      }
      drawMosaic(ctx as unknown as CanvasRenderingContext2D, 160, 24, time, state)
      const cells = rects.filter((r) => r.w === 3 && r.h === 3)
      const beams = rects.filter((r) => r.h === 24)
      return { cells, beams, meanAlpha: cells.reduce((s, r) => s + r.alpha, 0) / Math.max(1, cells.length) }
    }
    const low = paint(1)
    const high = paint(4)
    expect(low.cells.length).toBeGreaterThan(0)
    expect(high.cells.length).toBeGreaterThan(low.cells.length)
    expect(high.meanAlpha).toBeGreaterThan(low.meanAlpha)
    expect(high.beams).toHaveLength(0)
    const top = paint(4, true)
    expect(top.beams).toHaveLength(1)
    expect(paint(2, false, 0).cells).toEqual(paint(2, false, 9876).cells)
    expect(paint(2, false, 0, false).cells).not.toEqual(paint(2, false, 9876, false).cells)
  })

  it('neon 渲染强调色胶囊、满档擦除层与星尘 canvas；ambient 主题在静止时也标 live', () => {
    const { tree, json } = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon')
    expect(json.props['data-theme']).toBe('neon')
    // Picking neon is the explicit opt-in for ambient bubbles: the root carries
    // data-motion=live even without a drag; the default radiation stays static.
    expect(json.props['data-motion']).toBe('live')
    const still = renderSlider({ kind: 'runner', id: 'deepseek' }, 'radiation')
    expect(still.json.props['data-motion']).toBe('static')
    const dump = JSON.stringify(json)
    expect(dump).toContain('dsh-tl-neon-wipe')
    expect(dump).toContain('dsh-tl-neon-dust')
    expect(dump).toContain('dsh-tl-track')
    expect(dump).not.toContain('dsh-tl-flare')
    expect(dump).not.toContain('dsh-tl-fill')
    expect(resolveTheme('neon')).toBe(NEON_THEME)
    expect(headChildren.filter((el) => el.id === 'dsh-thinking-levels-effort-slider-neon')).toHaveLength(1)
    act(() => { tree?.unmount() })
  })

  it('drawNeon 拆成独立气泡层与星星层：气泡上升、星星漂移闪烁；档位/顶档增多；reduced-motion 冻结；不再有像素星尘', () => {
    function paintLayer(kind: 'all' | 'bubbles' | 'stars' | 'dots', index: number, top = false, time = 0, reducedMotion = true, contentFx?: ThemeDrawState['contentFx']) {
      const rects: { style: string }[] = []
      const fills: { style: string; arcs: number[][]; lines: number[] }[] = []
      const strokes: { style: string; arcs: number[][] }[] = []
      let pendingArcs: number[][] = []
      let pendingLines: number[] = []
      const ctx = {
        fillStyle: '' as unknown, strokeStyle: '' as unknown, lineWidth: 1,
        clearRect: () => { pendingArcs = []; pendingLines = [] },
        beginPath: () => { pendingArcs = []; pendingLines = [] },
        closePath: () => {},
        moveTo: (x: number, y: number) => { pendingLines.push(x, y) },
        lineTo: (x: number, y: number) => { pendingLines.push(x, y) },
        arc: (x: number, y: number, r: number) => { pendingArcs.push([x, y, r]) },
        fill: () => {
          const style = typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '[gradient]'
          fills.push({ style, arcs: pendingArcs.slice(), lines: pendingLines.slice() })
        },
        stroke: () => { strokes.push({ style: String(ctx.strokeStyle), arcs: pendingArcs.slice() }) },
        fillRect: () => { rects.push({ style: String(ctx.fillStyle) }) },
      }
      const state: ThemeDrawState = {
        fraction: index / 4, index, count: 5, top, dragging: false, reducedMotion,
        ...(contentFx === undefined ? {} : { contentFx }),
      }
      const context = ctx as unknown as CanvasRenderingContext2D
      if (kind === 'bubbles') drawNeonBubbles(context, 160, 24, time, state)
      else if (kind === 'stars') drawNeonStars(context, 160, 24, time, state)
      else if (kind === 'dots') drawNeonDots(context, 160, 24, time, state)
      else drawNeon(context, 160, 24, time, state)
      const bubbleRims = strokes.filter((s) => s.style.startsWith('rgba(236, 246, 255') || s.style.startsWith('rgba(240, 248, 255'))
      const bubbleFills = fills.filter((f) => f.arcs.length > 0)
      const starFills = fills.filter((f) => f.lines.length === 16 && f.arcs.length === 0)
      const warmStars = starFills.filter((f) => f.style.startsWith('rgba(255, 250, 240'))
      return { rects, fills, strokes, bubbleRims, bubbleFills, starFills, warmStars }
    }
    const lowB = paintLayer('bubbles', 1)
    const highB = paintLayer('bubbles', 3)
    const topB = paintLayer('bubbles', 4, true)
    const lowS = paintLayer('stars', 1)
    const highS = paintLayer('stars', 3)
    const topS = paintLayer('stars', 4, true)
    // Two separate painters: the bubble layer has only gloss bubbles (body +
    // highlight + rim); the star layer has only four-point sparkles.
    expect(lowB.rects).toHaveLength(0)
    expect(lowB.starFills).toHaveLength(0)
    expect(lowB.bubbleRims).toHaveLength(4)
    expect(lowB.bubbleFills).toHaveLength(8)
    expect(lowS.rects).toHaveLength(0)
    expect(lowS.bubbleRims).toHaveLength(0)
    expect(lowS.bubbleFills).toHaveLength(0)
    expect(lowS.starFills).toHaveLength(3)
    expect(lowS.warmStars).toHaveLength(3)
    for (const s of lowS.starFills) expect(s.lines).toHaveLength(16)
    // Density grows with the stop and the top stop adds extra elements.
    expect(highB.bubbleRims.length).toBeGreaterThan(lowB.bubbleRims.length)
    expect(topB.bubbleRims.length).toBeGreaterThan(highB.bubbleRims.length)
    expect(lowS.starFills).toHaveLength(3)
    expect(highS.starFills).toHaveLength(4)
    expect(topS.starFills).toHaveLength(6)
    // The composed painter clears once, has no square dust, and by default paints bubbles alone.
    const all = paintLayer('all', 3)
    expect(all.rects).toHaveLength(0)
    expect(all.bubbleRims).toHaveLength(highB.bubbleRims.length)
    expect(all.starFills).toHaveLength(0)
    expect(all.fills.length).toBe(highB.fills.length)
    expect(NEON_THEME.ambient).toBe(true)
    // Single-choice inner content: any one of bubbles / stars / dots, or none at all.
    const onlyBubbles = paintLayer('all', 3, false, 0, true, 'bubbles')
    expect(onlyBubbles.bubbleRims).toHaveLength(highB.bubbleRims.length)
    expect(onlyBubbles.starFills).toHaveLength(0)
    expect(onlyBubbles.fills).toEqual(all.fills)
    const onlyStars = paintLayer('all', 3, false, 0, true, 'stars')
    expect(onlyStars.bubbleRims).toHaveLength(0)
    expect(onlyStars.starFills).toHaveLength(highS.starFills.length)
    expect(onlyStars.fills).toEqual(highS.fills)
    const onlyDots = paintLayer('all', 3, false, 0, true, 'dots')
    const directDots = paintLayer('dots', 3, false, 0, true)
    expect(onlyDots.bubbleRims).toHaveLength(0)
    expect(onlyDots.starFills).toHaveLength(0)
    expect(onlyDots.fills.length).toBeGreaterThan(0)
    expect(onlyDots.fills).toEqual(directDots.fills)
    const clear = paintLayer('all', 3, false, 0, true, 'none')
    expect(clear.fills).toHaveLength(0)
    expect(clear.strokes).toHaveLength(0)
    // Legacy stackable arrays migrate by priority bubbles > stars > dots; [] → none.
    expect(paintLayer('all', 3, false, 0, true, ['stars', 'dots']).fills).toEqual(onlyStars.fills)
    expect(paintLayer('all', 3, false, 0, true, ['bubbles', 'stars']).fills).toEqual(all.fills)
    expect(paintLayer('all', 3, false, 0, true, []).fills).toHaveLength(0)
    // The slider root reflects the single selection and stops its ambient loop for none.
    const both = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon')
    expect(both.json.props['data-content-fx']).toBe('bubbles')
    expect(both.json.props['data-motion']).toBe('live')
    act(() => { both.tree?.unmount() })
    const dotsOnly = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon', { ...DEFAULT_APPEARANCE, sliderTheme: 'neon', sliderNeonContent: 'dots' })
    expect(dotsOnly.json.props['data-content-fx']).toBe('dots')
    expect(dotsOnly.json.props['data-motion']).toBe('live')
    act(() => { dotsOnly.tree?.unmount() })
    const starsOnly = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon', { ...DEFAULT_APPEARANCE, sliderTheme: 'neon', sliderNeonContent: 'stars' })
    expect(starsOnly.json.props['data-content-fx']).toBe('stars')
    expect(starsOnly.json.props['data-motion']).toBe('live')
    act(() => { starsOnly.tree?.unmount() })
    const none = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon', { ...DEFAULT_APPEARANCE, sliderTheme: 'neon', sliderNeonContent: 'none' })
    expect(none.json.props['data-content-fx']).toBe('none')
    expect(none.json.props['data-motion']).toBe('static')
    act(() => { none.tree?.unmount() })
    // Old profile value (stacked array) still renders, normalized to its highest-priority single layer.
    const legacyProfile = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon', {
      ...DEFAULT_APPEARANCE, sliderTheme: 'neon', sliderContentFx: ['bubbles', 'stars'],
    } as unknown as SliderAppearance)
    expect(legacyProfile.json.props['data-content-fx']).toBe('bubbles')
    act(() => { legacyProfile.tree?.unmount() })
    // Reduced motion freezes both layers; live motion moves bubbles and stars.
    expect(paintLayer('bubbles', 2, false, 0, true).bubbleRims).toEqual(paintLayer('bubbles', 2, false, 9876, true).bubbleRims)
    expect(paintLayer('stars', 2, false, 0, true).warmStars).toEqual(paintLayer('stars', 2, false, 9876, true).warmStars)
    expect(paintLayer('bubbles', 2, false, 0, false).bubbleRims).not.toEqual(paintLayer('bubbles', 2, false, 9876, false).bubbleRims)
    const movingStars = paintLayer('stars', 2, false, 9876, false)
    const frozenStars = paintLayer('stars', 2, false, 0, true)
    expect(frozenStars.warmStars).not.toEqual(movingStars.warmStars)
  })

  it('drawNeon 流动白点层：Low 及以下无白点，High 稀疏变亮，Max 22 颗全开并加速；自右向左穿过已填充区，reduced-motion 冻结', () => {
    function paintDots(index: number, top = false, time = 0, reducedMotion = true) {
      const rects: string[] = []
      const fills: { style: string; arcs: number[][] }[] = []
      let pendingArcs: number[][] = []
      const ctx = {
        fillStyle: '' as unknown, strokeStyle: '' as unknown, lineWidth: 1,
        clearRect: () => { pendingArcs = [] },
        beginPath: () => { pendingArcs = [] },
        closePath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        arc: (x: number, y: number, r: number) => { pendingArcs.push([x, y, r]) },
        fill: () => { fills.push({ style: String(ctx.fillStyle), arcs: pendingArcs.slice() }) },
        stroke: () => {},
        fillRect: () => { rects.push(String(ctx.fillStyle)) },
      }
      const state: ThemeDrawState = { fraction: index / 4, index, count: 5, top, dragging: false, reducedMotion, contentFx: 'dots' }
      drawNeonDots(ctx as unknown as CanvasRenderingContext2D, 160, 24, time, state)
      const dotFills = fills.filter((f) => f.arcs.length === 1)
      const cores = dotFills.filter((f, i) => i % 2 === 1)
      return { rects, fills, dotFills, cores }
    }
    // Reference energy ramp: nothing at/below the first third; Low sparse, High half, Max all 22.
    expect(neonFlowEnergy(0)).toBe(0)
    expect(neonFlowEnergy(1 / 4)).toBe(0)
    expect(neonFlowEnergy(1 / 2)).toBeCloseTo(0.25, 5)
    expect(neonFlowEnergy(3 / 4)).toBeCloseTo(0.625, 5)
    expect(neonFlowEnergy(1)).toBe(1)
    expect(neonFlowSpeed(1 / 4)).toBe(0.55)
    expect(neonFlowSpeed(3 / 4)).toBe(1.25)
    expect(neonFlowSpeed(1)).toBe(2)
    expect(neonFlowDotCount(0.25)).toBe(0)
    expect(neonFlowDotCount(0.5)).toBe(6)
    expect(neonFlowDotCount(0.75)).toBe(14)
    expect(neonFlowDotCount(1)).toBe(22)
    const none = paintDots(1)
    expect(none.fills).toHaveLength(0)
    const low = paintDots(2)
    const high = paintDots(3)
    const top = paintDots(4, true)
    // The active pool grows with the stop; only dots inside the filled rail are painted at t=0.
    expect(low.cores.length).toBeGreaterThan(0)
    expect(low.cores.length).toBeLessThanOrEqual(6)
    expect(high.cores.length).toBeGreaterThan(low.cores.length)
    expect(high.cores.length).toBeLessThanOrEqual(14)
    expect(top.cores).toHaveLength(22)
    // Two fills per dot (soft halo + white core), all circular, no pixel rects.
    for (const p of [low, high, top]) {
      expect(p.rects).toHaveLength(0)
      expect(p.dotFills).toHaveLength(p.cores.length * 2)
      expect(p.fills.every((x) => x.arcs.length === 1)).toBe(true)
    }
    expect(top.cores.every((f) => f.style.startsWith('rgba(255, 255, 255,'))).toBe(true)
    // Max is brighter and faster than High; dots only exist inside the filled part of the rail.
    const alphaOf = (style: string): number => Number(style.slice(style.lastIndexOf(', ') + 2, -1))
    const avgAlpha = (p: ReturnType<typeof paintDots>) => p.cores.reduce((s, f) => s + alphaOf(f.style), 0) / p.cores.length
    expect(avgAlpha(top)).toBeGreaterThan(avgAlpha(high))
    expect(avgAlpha(high)).toBeGreaterThanOrEqual(avgAlpha(low))
    for (const p of [low, high, top]) {
      const fraction = p === low ? 0.5 : p === high ? 0.75 : 1
      for (const f of p.cores) {
        expect(f.arcs[0]![0]).toBeLessThanOrEqual(160 * fraction + 0.001)
        expect(f.arcs[0]![1]).toBeGreaterThanOrEqual(24 * 0.08 - 0.001)
        expect(f.arcs[0]![1]).toBeLessThanOrEqual(24 * 0.92 + 0.001)
      }
    }
    // Motion: right-to-left sweep with time; reduced motion freezes the field.
    const t0 = paintDots(4, true, 0, false)
    const t1 = paintDots(4, true, 180, false)
    expect(t0.cores[0]!.arcs[0]![0]).toBeGreaterThan(t1.cores[0]!.arcs[0]![0])
    expect(t0.fills).not.toEqual(t1.fills)
    const frozenA = paintDots(4, true, 0, true)
    const frozenB = paintDots(4, true, 9999, true)
    expect(frozenA.fills).toEqual(frozenB.fills)
    // Single-choice dots on the live slider.
    const dots = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon', { ...DEFAULT_APPEARANCE, sliderTheme: 'neon', sliderNeonContent: 'dots' })
    expect(dots.json.props['data-content-fx']).toBe('dots')
    expect(dots.json.props['data-motion']).toBe('live')
    act(() => { dots.tree?.unmount() })
  })
})

describe('effort-slider/thumbs: 每个模型的滑块类型独立 + 默认自动匹配', () => {
  const deepseek = { provider: 'deepseek-official', modelId: 'deepseek-v4', modelName: 'DeepSeek V4' }
  const glm = { provider: 'zhipu', modelId: 'glm-4.6', modelName: 'GLM-4.6' }
  const kimi = { provider: 'moonshot', modelId: 'kimi-k2', modelName: 'Kimi K2' }
  const unknown = { provider: 'local', modelId: 'mystery', modelName: 'Mystery' }

  it('无覆盖时按家族自动匹配：DeepSeek→deepseek、GLM→glm、Kimi→kimi，未知→方块', () => {
    expect(resolveThumb('auto', deepseek)).toEqual({ kind: 'runner', id: 'deepseek' })
    expect(resolveThumb('auto', glm)).toEqual({ kind: 'runner', id: 'glm' })
    expect(resolveThumb('auto', kimi)).toEqual({ kind: 'runner', id: 'kimi' })
    expect(resolveThumb('auto', unknown)).toEqual({ kind: 'block' })
    expect(resolveThumb('auto', deepseek, {})).toEqual({ kind: 'runner', id: 'deepseek' })
    // 仅凭显示名 / provider 也能识别
    expect(resolveThumb('auto', { provider: 'moonshot', modelId: 'x', modelName: 'Kimi Latest' })).toEqual({ kind: 'runner', id: 'kimi' })
    expect(resolveThumb('auto', { provider: 'zhipu', modelId: 'x' })).toEqual({ kind: 'runner', id: 'glm' })
  })

  it('单模型覆盖只影响该 provider/model，其它模型保持家族匹配', () => {
    const overrides = {
      'zhipu/glm-4.6': 'glm' as const,
      'zhipu/glm-5': 'kimi' as const,
      'deepseek-official/deepseek-v4': 'deepseek-winter' as const,
    }
    expect(resolveThumb('auto', { provider: 'zhipu', modelId: 'glm-4.6' }, overrides)).toEqual({ kind: 'runner', id: 'glm' })
    expect(resolveThumb('auto', { provider: 'zhipu', modelId: 'glm-5' }, overrides)).toEqual({ kind: 'runner', id: 'kimi' })
    expect(resolveThumb('auto', kimi, overrides)).toEqual({ kind: 'runner', id: 'kimi' })
    expect(resolveThumb('auto', deepseek, overrides)).toEqual({ kind: 'runner', id: 'deepseek-winter' })
    expect(resolveThumb('auto', deepseek, { 'other/deepseek-v4': 'block' })).toEqual({ kind: 'runner', id: 'deepseek' })
  })

  it('显式 block / runner / deepseek-winter 生效；鲸鱼两态可互换', () => {
    expect(resolveThumb('auto', glm, { 'zhipu/glm-4.6': 'block' })).toEqual({ kind: 'block' })
    expect(resolveThumb('auto', glm, { 'zhipu/glm-4.6': 'glm' })).toEqual({ kind: 'runner', id: 'glm' })
    expect(resolveThumb('block', deepseek, { 'deepseek-official/deepseek-v4': 'deepseek' })).toEqual({ kind: 'runner', id: 'deepseek' })
    expect(resolveThumb('deepseek', deepseek, { 'deepseek-official/deepseek-v4': 'deepseek-winter' })).toEqual({ kind: 'runner', id: 'deepseek-winter' })
    expect(resolveThumb('deepseek-winter', deepseek, { 'deepseek-official/deepseek-v4': 'deepseek' })).toEqual({ kind: 'runner', id: 'deepseek' })
  })

  it('全局钉死后，单模型 auto 仍回自动匹配；无覆盖时沿用全局', () => {
    const overrides = { 'zhipu/glm-4.6': 'auto' as const }
    expect(resolveThumb('block', glm, overrides)).toEqual({ kind: 'runner', id: 'glm' })
    expect(resolveThumb('block', kimi, overrides)).toEqual({ kind: 'block' })
    expect(resolveThumb('deepseek-winter', kimi, overrides)).toEqual({ kind: 'runner', id: 'deepseek-winter' })
    expect(resolveThumb('block', glm, { 'zhipu/glm-4.6': 'auto' as never })).toEqual({ kind: 'runner', id: 'glm' })
  })

  it('缺少 provider 或 modelId 时不查覆盖（预览/不完整模型行）', () => {
    expect(resolveThumb('auto', { provider: 'zhipu', modelId: 'glm-4.6' }, { '/': 'block' })).toEqual({ kind: 'runner', id: 'glm' })
    expect(resolveThumb('auto', { modelId: 'glm-4.6' }, { 'zhipu/glm-4.6': 'block' })).toEqual({ kind: 'runner', id: 'glm' })
    expect(resolveThumb('auto', { provider: 'zhipu', modelId: 'glm-4.6' }, { 'zhipu/glm-4.6': 'block' })).toEqual({ kind: 'block' })
  })

  it('isDeepseekModel：只在 DeepSeek 家族行返回 true（两态按钮只给这类行）', () => {
    expect(isDeepseekModel(deepseek)).toBe(true)
    expect(isDeepseekModel({ provider: 'gateway', modelId: 'x', modelName: 'deepseek-chat' })).toBe(true)
    expect(isDeepseekModel(glm)).toBe(false)
    expect(isDeepseekModel(kimi)).toBe(false)
    expect(isDeepseekModel(unknown)).toBe(false)
  })
})

describe('effort-slider/themes: harness 节点光链主题', () => {
  it('harness 渲染深海蓝轨道 + 每个 stop 一个节点，节点数=stops 数、点亮的节点随档位增加', () => {
    expect(HARNESS_THEME_ID).toBe('harness')
    expect(THEMES.harness).toBe(HARNESS_THEME)
    expect(HARNESS_THEME.id).toBe('harness')
    expect(HARNESS_THEME.animate).toBe(true)
    expect(typeof HARNESS_THEME.draw).toBe('function')
    expect(HARNESS_CSS).toContain('[data-theme="harness"]')
    expect(HARNESS_CSS).toContain('background: #061a33;')
    expect(HARNESS_CSS).not.toContain('background-color')
    expect(HARNESS_CSS).toContain('dsh-tl-harness-node')
    const { tree, json } = renderSlider({ kind: 'runner', id: 'deepseek' }, 'harness')
    expect(json.props['data-theme']).toBe('harness')
    expect(json.props.role).toBe('slider')
    expect(json.props['aria-valuenow']).toBe(1)
    expect(json.props['data-top']).toBe('0')
    const dump = JSON.stringify(json)
    expect(dump).toContain('dsh-tl-harness-canvas')
    expect(dump).not.toContain('dsh-tl-flare')
    expect(dump).not.toContain('dsh-tl-fill')
    const nodes = findAll(json, (n) => n.props.className === 'dsh-tl-harness-node')
    expect(nodes).toHaveLength(STOPS.length)
    expect(nodes.map((n) => n.props['data-node-index'])).toEqual([0, 1, 2])
    // value 'low' is stop index 1: nodes 0 and 1 lit, node 2 still dark.
    expect(nodes.map((n) => n.props['data-lit'])).toEqual(['1', '1', '0'])
    // Nodes align with the stop ticks: first/last at the padded rail ends, middle centred.
    expect((nodes[0]?.props.style as Record<string, string>).left).toBe('calc(10px + 0 * (100% - 20px))')
    expect((nodes[1]?.props.style as Record<string, string>).left).toBe('calc(10px + 0.5 * (100% - 20px))')
    expect((nodes[2]?.props.style as Record<string, string>).left).toBe('calc(10px + 1 * (100% - 20px))')
    expect(resolveTheme('harness')).toBe(HARNESS_THEME)
    const sheet = headChildren.find((el) => el.id === 'dsh-thinking-levels-effort-slider-harness')
    expect(sheet?.textContent).toContain('[data-theme="harness"]')
    expect(headChildren.filter((el) => el.id === 'dsh-thinking-levels-effort-slider-harness')).toHaveLength(1)
    act(() => { tree?.unmount() })
  })

  it('drawHarness：已过链路发光并带行进光包；节点光晕数=已越过节点数；只有满档才画甩浪波峰', () => {
    function paint(index: number, top = false, time = 0, reducedMotion = true, count = 5) {
      const fills: { style: string; arcs: number[][] }[] = []
      const strokes: { style: string; width: number }[] = []
      const rects: string[] = []
      let pendingArcs: number[][] = []
      const gradient = (label: string) => { const g = { label, stops: [] as string[], addColorStop: (_o: number, c: string) => { g.stops.push(c) } }; return g }
      const ctx = {
        fillStyle: '' as unknown, strokeStyle: '' as unknown, lineWidth: 1, lineCap: '',
        clearRect: () => {},
        beginPath: () => { pendingArcs = [] },
        closePath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        arc: (x: number, y: number, r: number) => { pendingArcs.push([x, y, r]) },
        stroke() { strokes.push({ style: String(ctx.strokeStyle), width: Number(ctx.lineWidth) }) },
        fill() { fills.push({ style: typeof ctx.fillStyle === 'string' ? ctx.fillStyle : `[${(ctx.fillStyle as unknown as { label: string }).label}]`, arcs: pendingArcs }) },
        fillRect: () => { rects.push(String(ctx.fillStyle)) },
        createLinearGradient: () => gradient('linear'),
        createRadialGradient: () => gradient('radial'),
      } as unknown as CanvasRenderingContext2D
      const state: ThemeDrawState = { fraction: index / (count - 1), index, count, top, dragging: false, reducedMotion }
      drawHarness(ctx, 168, 24, time, state)
      const coreLinks = strokes.filter((s) => s.style === 'rgba(186, 236, 255, 0.92)')
      const dimLinks = strokes.filter((s) => s.style === 'rgba(110, 160, 210, 0.4)')
      const packets = fills.filter((f) => f.arcs.some((a) => a[2] === 2.2))
      const haloes = fills.filter((f) => f.arcs.some((a) => a[2] === 10))
      const waves = fills.filter((f) => f.style === '[linear]')
      const spray = rects.filter((style) => style.startsWith('rgba(196, 236, 255'))
      return { fills, strokes, rects, coreLinks, dimLinks, packets, haloes, waves, spray }
    }
    const low = paint(1)
    const high = paint(4)
    expect(low.coreLinks).toHaveLength(1)
    expect(low.dimLinks).toHaveLength(3)
    expect(high.coreLinks).toHaveLength(4)
    expect(high.dimLinks).toHaveLength(0)
    expect(low.packets.length).toBeGreaterThan(0)
    expect(high.packets.length).toBeGreaterThan(low.packets.length)
    expect(low.haloes).toHaveLength(2)
    expect(high.haloes).toHaveLength(5)
    expect(low.waves).toHaveLength(0)
    expect(paint(4, false).waves).toHaveLength(0)
    const top = paint(4, true)
    expect(top.waves).toHaveLength(1)
    expect(top.waves[0]?.style).toBe('[linear]')
    expect(top.spray.length).toBeGreaterThan(0)
    expect(top.coreLinks).toHaveLength(4)
    // Reduced motion freezes packets and crest; live motion animates them.
    expect(paint(3, true, 0, true, 5)).toEqual(paint(3, true, 9876, true, 5))
    expect(paint(2, false, 0, true, 5)).toEqual(paint(2, false, 9876, true, 5))
    expect(paint(2, false, 0, false, 5)).not.toEqual(paint(2, false, 9876, false, 5))
    expect(paint(4, true, 0, false, 5)).not.toEqual(paint(4, true, 9876, false, 5))
    // Single-stop slider still paints one halo and no links.
    const single = paint(0, false, 0, true, 1)
    expect(single.coreLinks).toHaveLength(0)
    expect(single.haloes).toHaveLength(1)
  })
})

describe('effort-slider/appearance: 192 组合全矩阵（4 主题 × 4 特效 × 12 滑块）', () => {
  it('三轴常量乘积为 192；每个组合都渲染成功并保持 role/aria、特效层与滑块不变量', () => {
    expect(SLIDER_THEMES).toHaveLength(4)
    expect(SLIDER_EFFECTS).toHaveLength(4)
    expect(SLIDER_THUMBS).toHaveLength(12)
    expect(SLIDER_THEMES.length * SLIDER_EFFECTS.length * SLIDER_THUMBS.length).toBe(192)
    const seen = new Set<string>()
    for (const theme of SLIDER_THEMES) {
      for (const effect of SLIDER_EFFECTS) {
        for (const thumbId of SLIDER_THUMBS) {
          const key = `${theme}|${effect}|${thumbId}`
          seen.add(key)
          const thumb = resolveThumb(thumbId, {
            provider: 'deepseek', modelId: 'deepseek-v4.1-flash', modelName: 'DeepSeek-V4.1-Flash',
          })
          let tree: ReturnType<typeof create> | undefined
          act(() => {
            tree = create(createElement(EffortSlider, {
              stops: STOPS, value: 'low', thumb, theme, effect, disabled: false, onCommit: () => {}, t,
            }))
          })
          const json = tree?.toJSON() as unknown as JsonNode
          // One slider with stable stop semantics for every combination.
          expect(json.props.role, key).toBe('slider')
          expect(json.props['aria-valuemin'], key).toBe(0)
          expect(json.props['aria-valuemax'], key).toBe(2)
          expect(json.props['aria-valuenow'], key).toBe(1)
          expect(json.props['aria-valuetext'], key).toBe('Low')
          expect(json.props['data-theme'], key).toBe(theme)
          expect(json.props['data-effect'], key).toBe(effect)
          const expectedThumb = thumbId === 'auto' ? 'deepseek' : thumbId
          expect(json.props['data-thumb'], key).toBe(expectedThumb)
          // Effect layer exists exactly for the three real effects; none never mounts it.
          const layers = findAll(json, (n) => n.props['data-effect-layer'] !== undefined)
          if (effect === 'none') {
            expect(layers, key).toHaveLength(0)
          } else {
            expect(layers, key).toHaveLength(1)
            expect(layers[0]?.type, key).toBe('canvas')
            expect(layers[0]?.props['data-effect-layer'], key).toBe(effect)
          }
          // Thumb axis: block renders the plain knob and no runner; runners render their strip.
          const girls = findAll(json, (n) => typeof n.props.className === 'string' && n.props.className.includes('dsh-tl-girl'))
          if (thumbId === 'block') {
            expect(girls, key).toHaveLength(0)
            expect(findAll(json, (n) => n.props.className === 'dsh-tl-knob'), key).toHaveLength(1)
          } else {
            expect(girls, key).toHaveLength(1)
            expect(String(girls[0]?.props.className), key).toContain(`dsh-tl-runner-${expectedThumb}`)
            expect(findAll(json, (n) => n.props.className === 'dsh-tl-knob'), key).toHaveLength(0)
          }
          act(() => { tree?.unmount() })
        }
      }
    }
    expect(seen.size).toBe(192)
  })
})
