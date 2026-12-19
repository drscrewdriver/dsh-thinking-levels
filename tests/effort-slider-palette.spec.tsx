/** RS-14 — custom three-stop level palette: host data attrs / inline vars /
 * current-by-fraction, Off label host colors, theme styles and painters. */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { RADIATION_CSS, THEMES } from '../src/client/effort-slider/themes/index.ts'
import { MOSAIC_CSS, drawMosaic } from '../src/client/effort-slider/themes/mosaic.tsx'
import { NEON_CSS, drawNeon } from '../src/client/effort-slider/themes/neon.tsx'
import { HARNESS_CSS, drawHarness } from '../src/client/effort-slider/themes/harness.tsx'
import { drawRadiation } from '../src/client/effort-slider/themes/radiation.tsx'
import { drawStardust, drawNova, drawAurora } from '../src/client/effort-slider/effects.ts'
import type { ThemeDrawState } from '../src/client/effort-slider/themes/types.ts'
import type { EffectDrawState } from '../src/client/effort-slider/effects.ts'
import { lightenRgb, paletteRgbAt, rgbaOf } from '../src/client/effort-slider/palette.ts'
import { paletteColorAt, SLIDER_THEMES, type SliderAppearance } from '../src/slider-appearance.ts'

const t = (key: string): string => key
const STOPS = [
  { id: 'auto', name: 'Auto' },
  { id: 'off', name: 'Off' },
  { id: 'low', name: 'Low' },
  { id: 'high', name: 'High' },
]
const CUSTOM = { sliderColorStart: '#12D1A0', sliderColorMid: '#4A84FF', sliderColorMax: '#C04BFF' }
const RESOLVED = { start: '#12d1a0', mid: '#4a84ff', max: '#c04bff' }

const headChildren: { tag: string; id: string; textContent: string }[] = []
;(globalThis as { document?: unknown }).document = {
  documentElement: { lang: 'en' },
  getElementById: (id: string) => headChildren.find((el) => el.id === id) ?? null,
  createElement: (tag: string) => ({ tag, id: '', textContent: '' }),
  head: { appendChild: (el: { tag: string; id: string; textContent: string }) => { headChildren.push(el) } },
  body: { hasAttribute: () => false },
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

function render(options: { value?: string; theme?: Parameters<typeof EffortSlider>[0]['theme']; effect?: Parameters<typeof EffortSlider>[0]['effect']; appearance?: Partial<SliderAppearance> } = {}) {
  let tree: ReturnType<typeof create> | undefined
  act(() => {
    tree = create(createElement(EffortSlider, {
      stops: STOPS, value: options.value ?? 'low', thumb: { kind: 'block' },
      theme: options.theme ?? 'radiation', effect: options.effect ?? 'none',
      appearance: options.appearance as SliderAppearance | undefined,
      disabled: false, onCommit: () => {}, t,
    }))
  })
  const json = tree?.toJSON() as unknown as JsonNode
  return { tree, json }
}

describe('effort-slider/palette: 三段配色随档位换色', () => {
  it('三段皆空时 data-palette=theme，根节点不带自定义颜色变量；四主题均声明代表色', () => {
    const { tree, json } = render({ value: 'low' })
    expect(json.props['data-palette']).toBe('theme')
    const style = json.props.style as Record<string, string>
    expect(style['--dsh-tl-color-start']).toBeUndefined()
    expect(style['--dsh-tl-color-mid']).toBeUndefined()
    expect(style['--dsh-tl-color-max']).toBeUndefined()
    expect(style['--dsh-tl-color-current']).toBeUndefined()
    act(() => { tree?.unmount() })
    for (const id of SLIDER_THEMES) {
      expect(THEMES[id].palette).toMatchObject({
        start: expect.stringMatching(/^#[0-9a-f]{6}$/),
        mid: expect.stringMatching(/^#[0-9a-f]{6}$/),
        max: expect.stringMatching(/^#[0-9a-f]{6}$/),
      })
    }
    const bogus = render({ appearance: { sliderColorStart: 'red', sliderColorMid: '#12345', sliderColorMax: '#gggggg' } })
    expect(bogus.json.props['data-palette']).toBe('theme')
    act(() => { bogus.tree?.unmount() })
  })

  it('自定义三色 → data-palette=custom 并写入 --dsh-tl-color-start/mid/max；current 随档位从 start 经中间色到 max', () => {
    const atAuto = render({ value: 'auto', appearance: CUSTOM })
    expect(atAuto.json.props['data-palette']).toBe('custom')
    const autoStyle = atAuto.json.props.style as Record<string, string>
    expect(autoStyle['--dsh-tl-color-start']).toBe(RESOLVED.start)
    expect(autoStyle['--dsh-tl-color-mid']).toBe(RESOLVED.mid)
    expect(autoStyle['--dsh-tl-color-max']).toBe(RESOLVED.max)
    // Stop 0 of 4 → fraction 0 → start.
    expect(autoStyle['--dsh-tl-color-current']).toBe(RESOLVED.start)
    act(() => { atAuto.tree?.unmount() })

    const atHigh = render({ value: 'high', appearance: CUSTOM })
    const highStyle = atHigh.json.props.style as Record<string, string>
    expect(highStyle['--dsh-tl-color-current']).toBe(RESOLVED.max)
    act(() => { atHigh.tree?.unmount() })

    const currents: string[] = []
    for (const value of ['auto', 'off', 'low', 'high']) {
      const view = render({ value, appearance: CUSTOM })
      expect(view.json.props['data-palette']).toBe('custom')
      currents.push((view.json.props.style as Record<string, string>)['--dsh-tl-color-current'] ?? '')
      act(() => { view.tree?.unmount() })
    }
    expect(currents).toHaveLength(4)
    expect(new Set(currents).size).toBe(4)
    expect(currents[0]).toBe(RESOLVED.start)
    expect(currents[3]).toBe(RESOLVED.max)
    expect(currents[1]).toBe(paletteColorAt(RESOLVED, 1 / 3))
    expect(currents[2]).toBe(paletteColorAt(RESOLVED, 2 / 3))
    expect(currents[1]).not.toBe(currents[2])
  })

  it('空段取当前主题代表色：neon 只给 start 时 mid/max 回落到 neon 主题色', () => {
    const { tree, json } = render({ value: 'high', theme: 'neon', appearance: { sliderColorStart: '#12d1a0' } })
    expect(json.props['data-theme']).toBe('neon')
    expect(json.props['data-palette']).toBe('custom')
    const style = json.props.style as Record<string, string>
    expect(style['--dsh-tl-color-start']).toBe('#12d1a0')
    expect(style['--dsh-tl-color-mid']).toBe(THEMES.neon.palette.mid)
    expect(style['--dsh-tl-color-max']).toBe(THEMES.neon.palette.max)
    expect(style['--dsh-tl-color-current']).toBe(THEMES.neon.palette.max)
    act(() => { tree?.unmount() })
  })

  it('Off 档位文字保留宿主原色，其它档位用 current；默认 palette=theme 时保持原文字色', () => {
    const atOff = render({ value: 'off', appearance: CUSTOM })
    const labels = (root: JsonNode) => Object.fromEntries(findAll(root, (n) => n.props['data-label-stop'] !== undefined)
      .map((n) => [n.props['data-label-stop'], n.props.style as Record<string, string>]))
    const offLabels = labels(atOff.json)
    expect(offLabels.off?.color).toBe('var(--dsw-alias-label-primary)')
    expect(offLabels.auto?.color).toBe('var(--dsh-tl-color-current)')
    expect(offLabels.low?.color).toBe('var(--dsh-tl-color-current)')
    expect(offLabels.high?.opacity).toBe(0.72)
    act(() => { atOff.tree?.unmount() })

    const atLow = render({ value: 'low', appearance: CUSTOM })
    const lowLabels = labels(atLow.json)
    expect(lowLabels.low?.color).toBe('var(--dsh-tl-color-current)')
    expect(lowLabels.low?.fontWeight).toBe(600)
    // Inactive Off still uses the host's tertiary label color, never the palette.
    expect(lowLabels.off?.color).toBe('var(--dsw-alias-label-tertiary)')
    expect(lowLabels.auto?.color).toBe('var(--dsh-tl-color-current)')
    act(() => { atLow.tree?.unmount() })

    const stock = render({ value: 'low' })
    const stockLabels = labels(stock.json)
    expect(stockLabels.low?.color).toBe('var(--dsw-alias-state-business-primary)')
    expect(stockLabels.off?.color).toBe('var(--dsw-alias-label-tertiary)')
    act(() => { stock.tree?.unmount() })
  })

  it('四主题样式表都带 [data-palette="custom"] 覆盖并引用根级 current/start/mid/max 变量', () => {
    for (const css of [RADIATION_CSS, MOSAIC_CSS, NEON_CSS, HARNESS_CSS]) {
      expect(css).toContain('[data-palette="custom"]')
      expect(css).toContain('var(--dsh-tl-color-current)')
      expect(css).toContain('var(--dsh-tl-color-start)')
      expect(css).toContain('var(--dsh-tl-color-mid)')
      expect(css).toContain('var(--dsh-tl-color-max)')
    }
  })
})

function recordingContext() {
  const ops: string[] = []
  let pendingArcs: number[][] = []
  const gradients: { label: string; stops: string[] }[] = []
  const pushStyle = (style: unknown): void => {
    if (typeof style === 'string') ops.push(style)
    else if (style && typeof style === 'object' && Array.isArray((style as { stops?: unknown }).stops)) ops.push(...(style as { stops: string[] }).stops)
  }
  const ctx = {
    fillStyle: '' as unknown, strokeStyle: '' as unknown, lineWidth: 1, lineCap: '',
    clearRect: () => {},
    save: () => {}, restore: () => {}, translate: () => {}, rotate: () => {}, scale: () => {},
    beginPath: () => { pendingArcs = [] }, closePath: () => {}, rect: () => {}, clip: () => {},
    moveTo: () => {}, lineTo: () => {}, quadraticCurveTo: () => {},
    arc: (x: number, y: number, r: number) => { pendingArcs.push([x, y, r]) },
    fill: () => { pushStyle(ctx.fillStyle) },
    fillRect: () => { pushStyle(ctx.fillStyle) },
    stroke: () => { pushStyle(ctx.strokeStyle) },
    setTransform: () => {},
    createLinearGradient: () => { const g = { label: 'linear', stops: [] as string[], addColorStop: (_o: number, c: string) => { g.stops.push(c) } }; gradients.push(g); return g },
    createRadialGradient: () => { const g = { label: 'radial', stops: [] as string[], addColorStop: (_o: number, c: string) => { g.stops.push(c) } }; gradients.push(g); return g },
  } as unknown as CanvasRenderingContext2D
  return { ctx, ops }
}

const P = { start: '#12d1a0', mid: '#4a84ff', max: '#c04bff' }
function customState(over: Partial<EffectDrawState> = {}): EffectDrawState {
  return { fraction: 1, index: 2, count: 3, top: true, dragging: false, reducedMotion: false, palette: P, ...over }
}

describe('effort-slider/palette: 四主题与特效取解析色（palette=null 时走原硬编码路径）', () => {
  it('paletteRgbAt 解析插值端点，rgbaOf/lightenRgb 供绘制取色', () => {
    expect(paletteRgbAt(P, 0)).toEqual([18, 209, 160])
    expect(paletteRgbAt(P, 0.5)).toEqual([74, 132, 255])
    expect(paletteRgbAt(P, 1)).toEqual([192, 75, 255])
    expect(rgbaOf([192, 75, 255], 0.5)).toBe('rgba(192, 75, 255, 0.5)')
    expect(lightenRgb([192, 75, 255], 0.35)).toEqual([214, 138, 255])
  })

  it('radiation / mosaic / harness：palette 非空时输出自定义 current 色，null 时为原硬编码色', () => {
    const cases: [string, (ctx: CanvasRenderingContext2D, w: number, h: number, time: number, s: ThemeDrawState) => void, string][] = [
      ['radiation', drawRadiation, 'rgba(192, 75, 255, 0)'],
      ['mosaic', drawMosaic, 'rgba(192, 75, 255, 0)'],
      ['harness', drawHarness, 'rgba(192, 75, 255, 0.34)'],
    ]
    for (const [name, painter, needle] of cases) {
      const custom = recordingContext()
      painter(custom.ctx, 168, 24, 0, customState({ reducedMotion: true, palette: P }))
      expect(custom.ops.length, name).toBeGreaterThan(0)
      expect(custom.ops, name).toContain(needle)
      expect(custom.ops.join('|'), name).toContain('192, 75, 255')
      const stock = recordingContext()
      painter(stock.ctx, 168, 24, 0, customState({ reducedMotion: true, palette: null }))
      expect(stock.ops.length, name).toBeGreaterThan(0)
      expect(stock.ops.join('|'), name).not.toContain('192, 75, 255')
      expect(stock.ops, name).not.toEqual(custom.ops)
    }
  })

  it('neon：胶囊星尘用档位色提亮绘制，默认路径保留蓝白星尘', () => {
    const custom = recordingContext()
    drawNeon(custom.ctx, 168, 24, 0, customState({ reducedMotion: true, palette: P }))
    const expected = rgbaOf(lightenRgb([192, 75, 255], 0.35), 0)
    const prefix = expected.slice(0, expected.lastIndexOf(', '))
    expect(custom.ops.join('|')).toContain(prefix)
    const stock = recordingContext()
    drawNeon(stock.ctx, 168, 24, 0, customState({ reducedMotion: true, palette: null }))
    expect(stock.ops.join('|')).toContain('rgba(240, 248, 255')
    expect(stock.ops.join('|')).not.toBe(custom.ops.join('|'))
  })

  it('stardust / nova / aurora：粒子与星爆取 current 色；默认路径不变', () => {
    const star = recordingContext()
    drawStardust(star.ctx, 168, 62, 0, customState({ reducedMotion: true }))
    expect(star.ops.join('|')).toContain('rgba(192, 75, 255')
    const starStock = recordingContext()
    drawStardust(starStock.ctx, 168, 62, 0, customState({ reducedMotion: true, palette: null }))
    expect(starStock.ops.join('|')).not.toContain('192, 75, 255')
    expect(starStock.ops.join('|')).toContain('255, 208, 132')

    const burstState = customState({ reducedMotion: false, novaBurstAt: 0 })
    const nova = recordingContext()
    drawNova(nova.ctx, 168, 62, 300, burstState)
    expect(nova.ops.join('|')).toContain('rgba(192, 75, 255')
    const novaStock = recordingContext()
    drawNova(novaStock.ctx, 168, 62, 300, { ...burstState, palette: null })
    expect(novaStock.ops.join('|')).toContain('255, 208, 132')
    expect(novaStock.ops.join('|')).not.toContain('192, 75, 255')

    const aurora = recordingContext()
    drawAurora(aurora.ctx, 168, 62, 300, burstState)
    expect(aurora.ops.join('|')).toContain('rgba(192, 75, 255')
    expect(aurora.ops.length).toBeGreaterThan(star.ops.length - 1)
    const auroraStock = recordingContext()
    drawAurora(auroraStock.ctx, 168, 62, 300, { ...burstState, palette: null })
    expect(auroraStock.ops.join('|')).not.toContain('192, 75, 255')
  })

  it('custom palette 下四种主题 × 四种特效渲染均保持 data-palette=custom 且不抛错', () => {
    for (const theme of SLIDER_THEMES) {
      for (const effect of ['none', 'stardust', 'nova', 'aurora'] as const) {
        const { tree, json } = render({ value: 'high', theme, effect, appearance: CUSTOM })
        expect(json.props['data-palette']).toBe('custom')
        expect(json.props['data-theme']).toBe(theme)
        expect(json.props['data-effect']).toBe(effect)
        expect((json.props.style as Record<string, string>)['--dsh-tl-color-current']).toBe(RESOLVED.max)
        act(() => { tree?.unmount() })
      }
    }
  })
})
