/**
 * RS-15 appearance controls: the tick tri-state (`data-ticks`), particle
 * silhouettes for effects and tracks, and the opt-in model-button ring.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { drawStardust, drawNova, drawAurora } from '../src/client/effort-slider/effects.ts'
import type { EffectDrawState } from '../src/client/effort-slider/effects.ts'
import { drawMosaic } from '../src/client/effort-slider/themes/mosaic.tsx'
import { drawNeon, drawNeonBubbles, drawNeonStars } from '../src/client/effort-slider/themes/neon.tsx'
import { drawHarness } from '../src/client/effort-slider/themes/harness.tsx'
import { normalizeAppearance, SLIDER_PARTICLE_SHAPES, type SliderAppearance, type SliderThemeId } from '../src/slider-appearance.ts'

const t = (key: string): string => key
const STOPS = [{ id: 'auto', name: 'Auto' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }]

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

function renderSlider(overrides: Partial<SliderAppearance>, theme: SliderThemeId = 'radiation', value = 'low') {
  const appearance = normalizeAppearance({ sliderTheme: theme, ...overrides })
  let tree: ReturnType<typeof create> | undefined
  act(() => {
    tree = create(createElement(EffortSlider, {
      stops: STOPS, value, thumb: { kind: 'block' }, theme, effect: 'none', appearance, disabled: false, onCommit: () => {}, t,
    }))
  })
  return { tree, json: tree?.toJSON() as unknown as JsonNode }
}

const styleOf = (node: JsonNode): Record<string, unknown> => node.props.style as Record<string, unknown>
const tickNodes = (json: JsonNode): JsonNode[] => findAll(json, (n) => n.props.className === 'dsh-tl-tick')
const harnessNodes = (json: JsonNode): JsonNode[] => findAll(json, (n) => n.props['data-node-index'] !== undefined)

describe('effort-slider/ticks: 根 data-ticks 三态', () => {
  it('radiation 默认 lit 保持高亮白；same 已过点与未过点同色；hidden 不渲染刻度节点', () => {
    const lit = renderSlider({}, 'radiation', 'low')
    expect(lit.json.props['data-ticks']).toBe('lit')
    const litTicks = tickNodes(lit.json)
    expect(litTicks).toHaveLength(1)
    expect(litTicks[0]?.props['data-tick-lit']).toBe('1')
    expect(styleOf(litTicks[0] as JsonNode).background).toBe('#fff')
    expect(styleOf(litTicks[0] as JsonNode).opacity).toBe(1)
    act(() => { lit.tree?.unmount() })

    const same = renderSlider({ sliderTicks: 'same' }, 'radiation', 'low')
    expect(same.json.props['data-ticks']).toBe('same')
    const sameTicks = tickNodes(same.json)
    expect(sameTicks).toHaveLength(1)
    expect(sameTicks[0]?.props['data-tick-lit']).toBe('1')
    expect(styleOf(sameTicks[0] as JsonNode).background).toBe('#fff')
    expect(styleOf(sameTicks[0] as JsonNode).opacity).toBe(0.65)
    act(() => { same.tree?.unmount() })

    const auto = renderSlider({ sliderTicks: 'same' }, 'radiation', 'auto')
    const autoTicks = tickNodes(auto.json)
    expect(autoTicks).toHaveLength(1)
    expect(autoTicks[0]?.props['data-tick-lit']).toBe('0')
    expect(styleOf(autoTicks[0] as JsonNode).background).toBe('#fff')
    expect(styleOf(autoTicks[0] as JsonNode).opacity).toBe(0.65)
    act(() => { auto.tree?.unmount() })

    const hidden = renderSlider({ sliderTicks: 'hidden' }, 'radiation', 'low')
    expect(hidden.json.props['data-ticks']).toBe('hidden')
    expect(tickNodes(hidden.json)).toHaveLength(0)
    act(() => { hidden.tree?.unmount() })
  })

  it('自定义配色下 lit 已过点用 current 色，same 回落到与其余刻度同色', () => {
    const colors = { sliderColorStart: '#12d1a0', sliderColorMid: '#4a84ff', sliderColorMax: '#c04bff' }
    const lit = renderSlider({ ...colors }, 'radiation', 'low')
    expect(lit.json.props['data-palette']).toBe('custom')
    const litTick = tickNodes(lit.json)[0] as JsonNode
    expect(styleOf(litTick).background).toBe('var(--dsh-tl-color-current)')
    expect(styleOf(litTick).opacity).toBe(1)
    act(() => { lit.tree?.unmount() })

    const same = renderSlider({ ...colors, sliderTicks: 'same' }, 'radiation', 'low')
    const sameTick = tickNodes(same.json)[0] as JsonNode
    expect(styleOf(sameTick).background).toBe('#fff')
    expect(styleOf(sameTick).opacity).toBe(0.65)
    act(() => { same.tree?.unmount() })
    const hidden = renderSlider({ ...colors, sliderTicks: 'hidden' }, 'radiation', 'low')
    expect(tickNodes(hidden.json)).toHaveLength(0)
    act(() => { hidden.tree?.unmount() })
  })

  it('mosaic 与 neon 的刻度三态：lit 默认、same 用未过点色、hidden 无节点', () => {
    const expected = {
      mosaic: { litPassed: '#eaf4ff', same: 'rgba(234, 244, 255, .36)' },
      neon: { litPassed: '#ffffff', same: 'rgba(255, 255, 255, .5)' },
    } as const
    for (const theme of ['mosaic', 'neon'] as const) {
      const lit = renderSlider({}, theme, 'low')
      expect(lit.json.props['data-ticks']).toBe('lit')
      const litTick = tickNodes(lit.json)[0] as JsonNode
      expect(styleOf(litTick).background, theme).toBe(expected[theme].litPassed)
      expect(litTick.props['data-tick-lit']).toBe('1')
      act(() => { lit.tree?.unmount() })

      const same = renderSlider({ sliderTicks: 'same' }, theme, 'low')
      const sameTick = tickNodes(same.json)[0] as JsonNode
      expect(styleOf(sameTick).background, theme).toBe(expected[theme].same)
      expect(styleOf(sameTick).boxShadow, theme).toBe('none')
      act(() => { same.tree?.unmount() })

      const hidden = renderSlider({ sliderTicks: 'hidden' }, theme, 'low')
      expect(tickNodes(hidden.json), theme).toHaveLength(0)
      act(() => { hidden.tree?.unmount() })
    }
  })

  it('harness 节点随 ticks 三态：lit 点亮已过节点、same 全部未点亮、hidden 不渲染节点', () => {
    const lit = renderSlider({}, 'harness', 'low')
    const litNodes = harnessNodes(lit.json)
    expect(litNodes).toHaveLength(3)
    expect(litNodes.map((n) => n.props['data-lit'])).toEqual(['1', '1', '0'])
    expect(litNodes.map((n) => n.props['data-tick-lit'])).toEqual(['1', '1', '0'])
    act(() => { lit.tree?.unmount() })

    const same = renderSlider({ sliderTicks: 'same' }, 'harness', 'low')
    const sameNodes = harnessNodes(same.json)
    expect(sameNodes).toHaveLength(3)
    expect(sameNodes.map((n) => n.props['data-lit'])).toEqual(['0', '0', '0'])
    expect(sameNodes.map((n) => n.props['data-tick-lit'])).toEqual(['1', '1', '0'])
    act(() => { same.tree?.unmount() })

    const hidden = renderSlider({ sliderTicks: 'hidden' }, 'harness', 'low')
    expect(hidden.json.props['data-ticks']).toBe('hidden')
    expect(harnessNodes(hidden.json)).toHaveLength(0)
    act(() => { hidden.tree?.unmount() })
  })

  it('根节点 data-particle-shape 默认 circle，四形状随 appearance 写入', () => {
    const base = renderSlider({})
    expect(base.json.props['data-particle-shape']).toBe('circle')
    act(() => { base.tree?.unmount() })
    for (const shape of SLIDER_PARTICLE_SHAPES) {
      const { tree, json } = renderSlider({ sliderParticleShape: shape, sliderParticleSymbol: '★' })
      expect(json.props['data-particle-shape'], shape).toBe(shape)
      expect(json.props['data-ticks']).toBe('lit')
      act(() => { tree?.unmount() })
    }
  })
})

interface Recorder {
  fills: { style: string; arcs: number[][]; lines: number[] }[]
  texts: { text: string; x: number; y: number; font: string; align: string; baseline: string; style: string }[]
  rects: number
}

function makeContext(): { ctx: CanvasRenderingContext2D; rec: Recorder } {
  const rec: Recorder = { fills: [], texts: [], rects: 0 }
  let pendingArcs: number[][] = []
  let pendingLines: number[] = []
  const ctx = {
    fillStyle: '' as unknown, strokeStyle: '' as unknown, font: '', textAlign: 'start', textBaseline: 'alphabetic',
    lineWidth: 1, lineCap: '',
    clearRect: () => {},
    save: () => {},
    restore: () => {},
    beginPath: () => { pendingArcs = []; pendingLines = [] },
    closePath: () => {},
    moveTo: (x: number, y: number) => { pendingLines.push(x, y) },
    lineTo: (x: number, y: number) => { pendingLines.push(x, y) },
    arc: (x: number, y: number, r: number) => { pendingArcs.push([x, y, r]) },
    rect: () => {},
    clip: () => {},
    fill: () => {
      const style = typeof ctx.fillStyle === 'string'
        ? ctx.fillStyle
        : `[${(ctx.fillStyle as unknown as { label: string }).label}]`
      rec.fills.push({ style, arcs: pendingArcs.slice(), lines: pendingLines.slice() })
    },
    stroke: () => {},
    fillRect: () => { rec.rects += 1 },
    fillText: (text: string, x: number, y: number) => {
      rec.texts.push({ text, x, y, font: ctx.font, align: ctx.textAlign, baseline: ctx.textBaseline, style: String(ctx.fillStyle) })
    },
    setTransform: () => {},
    createLinearGradient: () => {
      const g = { label: 'linear', addColorStop: () => {} }
      return g
    },
    createRadialGradient: () => {
      const g = { label: 'radial', addColorStop: () => {} }
      return g
    },
  } as unknown as CanvasRenderingContext2D
  return { ctx, rec }
}

function lookState(over: Partial<EffectDrawState> = {}): EffectDrawState {
  return { fraction: 0.5, index: 1, count: 3, top: false, dragging: false, reducedMotion: true, palette: null, ...over }
}

function record(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, time: number, state: EffectDrawState) => void,
  state: EffectDrawState,
  time = 0,
): Recorder {
  const { ctx, rec } = makeContext()
  draw(ctx, 168, 62, time, state)
  return rec
}

describe('effort-slider/particles: 四形状作用于特效与主题粒子', () => {
  it('stardust 星点：circle 保持 arc；diamond/star4 用多边形；custom 用 fillText 绘制首字形', () => {
    const base = lookState()
    const circle = record(drawStardust, base)
    expect(circle.texts).toHaveLength(0)
    expect(circle.fills.some((f) => f.arcs.some((a) => a[2] === 0.9))).toBe(true)
    for (const shape of ['diamond', 'star4'] as const) {
      const rec = record(drawStardust, { ...base, particleShape: shape })
      expect(rec.texts, shape).toHaveLength(0)
      expect(rec.fills.some((f) => f.lines.length > 0 && f.arcs.length === 0), shape).toBe(true)
      // The 23 drifting points no longer add circular arcs.
      expect(rec.fills.filter((f) => f.arcs.length > 0).length, shape)
        .toBeLessThan(circle.fills.filter((f) => f.arcs.length > 0).length)
    }
    const custom = record(drawStardust, { ...base, particleShape: 'custom', particleSymbol: '★' })
    expect(custom.texts).toHaveLength(23)
    expect(custom.texts.every((x) => x.text === '★' && x.align === 'center' && x.baseline === 'middle')).toBe(true)
    expect(custom.texts.every((x) => x.font.length > 0 && x.style.includes('rgba('))).toBe(true)
    const fallback = record(drawStardust, { ...base, particleShape: 'custom', particleSymbol: '   ' })
    expect(fallback.texts[0]?.text).toBe('✦')
  })

  it('nova 星迁粒子与 aurora 合成层同样走粒子形状', () => {
    const base = lookState({ fraction: 1, index: 2, count: 3, top: true, reducedMotion: false, novaBurstAt: 0, palette: null })
    const circle = record(drawNova, base, 200)
    expect(circle.texts).toHaveLength(0)
    expect(circle.fills.some((f) => f.style.startsWith('rgba(255, 244, 214') && f.arcs.some((a) => a[2] === 1.6))).toBe(true)

    const custom = record(drawNova, { ...base, particleShape: 'custom', particleSymbol: '✧' }, 200)
    expect(custom.texts).toHaveLength(16)
    expect(custom.texts.every((x) => x.text === '✧' && x.style.startsWith('rgba(255, 244, 214'))).toBe(true)

    const diamond = record(drawNova, { ...base, particleShape: 'diamond' }, 200)
    expect(diamond.texts).toHaveLength(0)
    // diamond path: moveTo + 3 lineTo => 8 numbers.
    const diamondStars = diamond.fills.filter((f) => f.style.startsWith('rgba(255, 244, 214') && f.lines.length === 8 && f.arcs.length === 0)
    expect(diamondStars).toHaveLength(16)

    const aurora = record(drawAurora, base, 200)
    expect(aurora.texts).toHaveLength(0)
    const auroraCustom = record(drawAurora, { ...base, particleShape: 'custom', particleSymbol: '✦' }, 200)
    // 46 ambient stardust points at the top stop + 16 migrating nova stars.
    expect(auroraCustom.texts).toHaveLength(62)
    expect(auroraCustom.texts.every((x) => x.text === '✦')).toBe(true)
  })

  it('mosaic 点亮格：circle 保持像素格；其余形状替换为粒子/自定义字形', () => {
    const base = lookState()
    const circle = record(drawMosaic, base)
    expect(circle.rects).toBeGreaterThan(20)
    expect(circle.texts).toHaveLength(0)
    const custom = record(drawMosaic, { ...base, particleShape: 'custom', particleSymbol: '◆' })
    expect(custom.rects).toBe(0)
    expect(custom.texts.length).toBeGreaterThan(0)
    expect(custom.texts.every((x) => x.text === '◆')).toBe(true)
    const diamond = record(drawMosaic, { ...base, particleShape: 'diamond' })
    expect(diamond.rects).toBe(0)
    expect(diamond.fills.filter((f) => f.lines.length === 8 && f.arcs.length === 0).length).toBe(custom.texts.length)
  })

  it('neon 单内容：默认只画气泡（恒为圆）；stars 单选时默认四角星，diamond/star4/custom 切形状', () => {
    const base = lookState()
    const circle = record(drawNeon, base)
    expect(circle.rects).toBe(0)
    expect(circle.texts).toHaveLength(0)
    // Default (bubbles): 6 bubbles at this stop, each a body arc + a highlight arc, no polygon / star.
    const bubbleFills = circle.fills.filter((f) => f.arcs.length > 0 && f.lines.length === 0)
    expect(bubbleFills).toHaveLength(12)
    expect(circle.fills.filter((f) => f.style.startsWith('rgba(255, 250, 240'))).toHaveLength(0)
    // Stars chosen alone (4): circle keeps the classic warm four-point sparkle.
    const starsOnlyState = { ...base, contentFx: 'stars' as const }
    const stars = record(drawNeon, starsOnlyState)
    const warm = stars.fills.filter((f) => f.style.startsWith('rgba(255, 250, 240'))
    expect(warm).toHaveLength(4)
    for (const f of warm) expect(f.lines).toHaveLength(16)
    expect(stars.fills.filter((f) => f.arcs.length > 0)).toHaveLength(0)
    const custom = record(drawNeon, { ...starsOnlyState, particleShape: 'custom', particleSymbol: '◆' })
    expect(custom.rects).toBe(0)
    expect(custom.fills).toHaveLength(0)
    expect(custom.texts).toHaveLength(4)
    expect(custom.texts.every((x) => x.text === '◆')).toBe(true)
    const diamond = record(drawNeon, { ...starsOnlyState, particleShape: 'diamond' })
    expect(diamond.texts).toHaveLength(0)
    expect(diamond.fills.filter((f) => f.lines.length === 8 && f.arcs.length === 0
      && f.style.startsWith('rgba(255, 250, 240'))).toHaveLength(4)
    const star = record(drawNeon, { ...starsOnlyState, particleShape: 'star4' })
    expect(star.texts).toHaveLength(0)
    expect(star.fills.filter((f) => f.lines.length === 16 && f.arcs.length === 0
      && f.style.startsWith('rgba(255, 250, 240'))).toHaveLength(4)
    // The standalone layers are separable: bubbles never emit polygons, stars never emit arcs.
    const bubblesOnly = record(drawNeonBubbles, base)
    expect(bubblesOnly.fills).toHaveLength(12)
    expect(bubblesOnly.fills.every((f) => f.arcs.length > 0 && f.lines.length === 0)).toBe(true)
    const starsOnly = record(drawNeonStars, base)
    expect(starsOnly.fills).toHaveLength(4)
    expect(starsOnly.fills.every((f) => f.lines.length === 16 && f.arcs.length === 0)).toBe(true)
  })

  it('harness 满档波峰飞溅光点：circle 保持像素点；custom/star4 用所选形状', () => {
    const top = lookState({ fraction: 1, index: 4, count: 5, top: true })
    const circle = record(drawHarness, top)
    expect(circle.rects).toBe(12)
    expect(circle.texts).toHaveLength(0)
    const custom = record(drawHarness, { ...top, particleShape: 'custom', particleSymbol: '✦' })
    expect(custom.rects).toBe(0)
    expect(custom.texts).toHaveLength(12)
    expect(custom.texts.every((x) => x.text === '✦' && x.style.startsWith('rgba(196, 236, 255'))).toBe(true)
    const star = record(drawHarness, { ...top, particleShape: 'star4' })
    expect(star.rects).toBe(0)
    expect(star.texts).toHaveLength(0)
    expect(star.fills.filter((f) => f.lines.length === 16 && f.arcs.length === 0 && f.style.startsWith('rgba(196, 236, 255')).length).toBe(12)
  })
})
