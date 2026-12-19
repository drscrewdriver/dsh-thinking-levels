/**
 * RS-7/RS-8 appearance axis: the opt-in overlay effect layer — registry, host
 * wiring (`effect` prop, `data-effect`, `[data-effect-layer]`, rAF counts),
 * the stardust painter (ribbon, drifting points, four-point stars, breathing
 * core, stop tint, reduced motion) and the one-shot nova burst (shockwave,
 * migrating stars, light blades, non-top→top trigger, armed guard).
 */
import { afterEach, describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import {
  drawAurora, drawNova, drawStardust, EFFECTS, EFFECT_CANVAS_STYLE, NONE_EFFECT, NOVA_DURATION_MS, resolveEffect, stardustTint,
} from '../src/client/effort-slider/effects.ts'
import type { EffectDrawState } from '../src/client/effort-slider/effects.ts'

const t = (key: string): string => key
const STOPS = [{ id: 'auto', name: 'Auto' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }]

const headChildren: { tag: string; id: string; textContent: string }[] = []
const docStub = {
  documentElement: { lang: 'en' },
  getElementById: (id: string) => headChildren.find((el) => el.id === id) ?? null,
  createElement: (tag: string) => ({ tag, id: '', textContent: '' }),
  head: { appendChild: (el: { tag: string; id: string; textContent: string }) => { headChildren.push(el) } },
  body: { attributes: true, hasAttribute: () => false },
}
;(globalThis as { document?: unknown }).document = docStub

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

function renderSlider(effect?: Parameters<typeof EffortSlider>[0]['effect'], theme?: Parameters<typeof EffortSlider>[0]['theme'], ambient?: boolean) {
  let tree: ReturnType<typeof create> | undefined
  act(() => {
    tree = create(createElement(EffortSlider, {
      stops: STOPS, value: 'low', thumb: { kind: 'runner', id: 'deepseek' }, theme, effect, ambient, disabled: false, onCommit: () => {}, t,
    }))
  })
  return { tree, json: tree?.toJSON() as unknown as JsonNode }
}

describe('effort-slider/effects: 注册表与宿主接线', () => {
  it('none、stardust、nova 与 aurora 全部注册，未知特效回退为无特效', () => {
    expect(EFFECTS.none).toBe(NONE_EFFECT)
    expect(NONE_EFFECT).toMatchObject({ id: 'none', animate: false })
    expect(NONE_EFFECT.draw).toBeUndefined()
    expect(EFFECTS.stardust.id).toBe('stardust')
    expect(EFFECTS.stardust.animate).toBe(true)
    expect(EFFECTS.stardust.draw).toBe(drawStardust)
    expect(EFFECTS.nova.id).toBe('nova')
    expect(EFFECTS.nova.animate).toBe(true)
    expect(EFFECTS.nova.draw).toBe(drawNova)
    expect(NOVA_DURATION_MS).toBe(900)
    expect(resolveEffect('none')).toBe(NONE_EFFECT)
    expect(resolveEffect('stardust')).toBe(EFFECTS.stardust)
    expect(EFFECTS.aurora.id).toBe('aurora')
    expect(EFFECTS.aurora.animate).toBe(true)
    expect(EFFECTS.aurora.draw).toBe(drawAurora)
    expect(Object.keys(EFFECTS)).toEqual(['none', 'stardust', 'nova', 'aurora'])
    expect(resolveEffect('nova')).toBe(EFFECTS.nova)
    expect(resolveEffect('aurora')).toBe(EFFECTS.aurora)
    expect(resolveEffect('bogus')).toBe(NONE_EFFECT)
    expect(EFFECT_CANVAS_STYLE).toMatchObject({ position: 'absolute', pointerEvents: 'none', mixBlendMode: 'screen' })
  })

  it('默认 effect=none 时不渲染特效 canvas；静止态无论有无特效都 data-motion=static；显式特效渲染 [data-effect-layer] 且根节点带 data-effect；ambient 预览为 live；标签上下错开', () => {
    const none = renderSlider()
    expect(none.json.props['data-effect']).toBe('none')
    expect(none.json.props['data-motion']).toBe('static')
    expect(none.json.props.role).toBe('slider')
    expect(findAll(none.json, (n) => n.props['data-effect-layer'] !== undefined)).toHaveLength(0)
    act(() => { none.tree?.unmount() })

    const star = renderSlider('stardust', 'radiation')
    expect(star.json.props['data-effect']).toBe('stardust')
    expect(star.json.props['data-theme']).toBe('radiation')
    expect(star.json.props['data-motion']).toBe('static')
    const layers = findAll(star.json, (n) => n.props['data-effect-layer'] !== undefined)
    expect(layers).toHaveLength(1)
    expect(layers[0]?.type).toBe('canvas')
    expect(layers[0]?.props['data-effect-layer']).toBe('stardust')
    expect(layers[0]?.props.style).toEqual(EFFECT_CANVAS_STYLE)
    act(() => { star.tree?.unmount() })

    const nova = renderSlider('nova', 'harness')
    expect(nova.json.props['data-effect']).toBe('nova')
    expect(nova.json.props['data-top']).toBe('0')
    expect(nova.json.props['data-nova-armed']).toBe('1')
    expect(nova.json.props['data-nova-burst']).toBe('0')
    const novaLayer = findAll(nova.json, (n) => n.props['data-effect-layer'] !== undefined)
    expect(novaLayer).toHaveLength(1)
    expect(novaLayer[0]?.props['data-effect-layer']).toBe('nova')
    act(() => { nova.tree?.unmount() })

    const aurora = renderSlider('aurora', 'mosaic')
    expect(aurora.json.props['data-effect']).toBe('aurora')
    expect(findAll(aurora.json, (n) => n.props['data-effect-layer'] === 'aurora')).toHaveLength(1)
    act(() => { aurora.tree?.unmount() })

    const unknown = renderSlider('bogus' as Parameters<typeof EffortSlider>[0]['effect'], 'mosaic')
    expect(unknown.json.props['data-effect']).toBe('none')
    expect(unknown.json.props['data-motion']).toBe('static')
    expect(findAll(unknown.json, (n) => n.props['data-effect-layer'] !== undefined)).toHaveLength(0)
    act(() => { unknown.tree?.unmount() })

    const ambient = renderSlider('none', 'radiation', true)
    expect(ambient.json.props['data-motion']).toBe('live')
    // Two label rows below the track: even stops lower, odd stops upper; zone grows to fit.
    expect((ambient.json.props.style as Record<string, string>).height).toBe('88px')
    expect(ambient.json.props.role).toBe('slider')
    const labels = findAll(ambient.json, (n) => n.props['data-label-stop'] !== undefined)
    expect(labels.map((n) => (n.props.style as Record<string, string>).bottom)).toEqual(['0px', '15px', '0px'])
    act(() => { ambient.tree?.unmount() })
  })

  it('effect 轴与四主题正交：每个已注册主题都能带 stardust 层渲染', () => {
    for (const theme of ['radiation', 'mosaic', 'neon', 'harness'] as const) {
      const { tree, json } = renderSlider('stardust', theme)
      expect(json.props['data-theme']).toBe(theme)
      expect(json.props['data-effect']).toBe('stardust')
      expect(findAll(json, (n) => n.props['data-effect-layer'] === 'stardust')).toHaveLength(1)
      act(() => { tree?.unmount() })
    }
  })
})

const originalWindow = (globalThis as { window?: unknown }).window
const originalRO = (globalThis as { ResizeObserver?: unknown }).ResizeObserver
const originalMO = (globalThis as { MutationObserver?: unknown }).MutationObserver

afterEach(() => {
  ;(globalThis as { window?: unknown }).window = originalWindow
  ;(globalThis as { ResizeObserver?: unknown }).ResizeObserver = originalRO
  ;(globalThis as { MutationObserver?: unknown }).MutationObserver = originalMO
})

interface Recorder {
  fills: { style: string; arcs: number[][]; lines: number[] }[]
  strokes: { style: string; width: number; arcs: number[][]; lines: number[] }[]
  gradients: { label: string; stops: string[] }[]
  cleared: number[][]
}

function makeContext(): { ctx: CanvasRenderingContext2D; rec: Recorder } {
  const rec: Recorder = { fills: [], strokes: [], gradients: [], cleared: [] }
  let pendingArcs: number[][] = []
  let pendingLines: number[] = []
  const ctx = {
    fillStyle: '' as unknown, strokeStyle: '' as unknown, lineWidth: 1, lineCap: '',
    clearRect: (x: number, y: number, w: number, h: number) => { rec.cleared.push([x, y, w, h]) },
    save: () => {},
    restore: () => {},
    beginPath: () => { pendingArcs = []; pendingLines = [] },
    closePath: () => {},
    moveTo: (x: number, y: number) => { pendingLines.push(x, y) },
    lineTo: (x: number, y: number) => { pendingLines.push(x, y) },
    arc: (x: number, y: number, r: number) => { pendingArcs.push([x, y, r]) },
    fill: () => {
      const style = typeof ctx.fillStyle === 'string'
        ? ctx.fillStyle
        : `[${(ctx.fillStyle as unknown as { label: string }).label}]`
      rec.fills.push({ style, arcs: pendingArcs.slice(), lines: pendingLines.slice() })
    },
    stroke: () => {
      rec.strokes.push({ style: String(ctx.strokeStyle), width: Number(ctx.lineWidth), arcs: pendingArcs.slice(), lines: pendingLines.slice() })
    },
    rect: () => {},
    clip: () => {},
    ellipse: () => {},
    translate: () => {},
    rotate: () => {},
    scale: () => {},
    fillRect: () => {},
    setTransform: () => {},
    createLinearGradient: () => {
      const g = { label: 'linear', stops: [] as string[], addColorStop: (_o: number, c: string) => { g.stops.push(c) } }
      rec.gradients.push(g)
      return g
    },
    createRadialGradient: () => {
      const g = { label: 'radial', stops: [] as string[], addColorStop: (_o: number, c: string) => { g.stops.push(c) } }
      rec.gradients.push(g)
      return g
    },
  } as unknown as CanvasRenderingContext2D
  return { ctx, rec }
}

function paint(index: number, top = false, time = 0, reducedMotion = true, count = 3, dragging = false, width = 168, height = 62) {
  const { ctx, rec } = makeContext()
  const state: EffectDrawState = {
    fraction: count <= 1 ? 0 : index / (count - 1), index, count, top, dragging, reducedMotion,
  }
  drawStardust(ctx, width, height, time, state)
  const pointFills = rec.fills.filter((f) => f.arcs.some((a) => a[2] === 0.9 || a[2] === 1.5))
  const sparkleFills = rec.fills.filter((f) => f.style.startsWith('rgba(255, 250, 240'))
  const ribbonFills = rec.fills.filter((f) => f.style === '[linear]')
  const radialFills = rec.fills.filter((f) => f.style === '[radial]')
  const coreFills = rec.fills.filter((f) => f.style.startsWith('rgba(255, 255, 255'))
  const linear = rec.gradients.filter((g) => g.label === 'linear')
  const radial = rec.gradients.filter((g) => g.label === 'radial')
  return { rec, pointFills, sparkleFills, ribbonFills, radialFills, coreFills, linear, radial }
}

describe('effort-slider/effects: stardust 绘制', () => {
  it('stardustTint 三段插值：低档冷蓝、中档紫、顶档暖金，并夹紧范围', () => {
    expect(stardustTint(0)).toEqual([118, 186, 255])
    expect(stardustTint(0.5)).toEqual([186, 148, 255])
    expect(stardustTint(1)).toEqual([255, 208, 132])
    expect(stardustTint(-3)).toEqual([118, 186, 255])
    expect(stardustTint(9)).toEqual([255, 208, 132])
    const quarter = stardustTint(0.25)
    expect(quarter[0]).toBeGreaterThan(118)
    expect(quarter[0]).toBeLessThan(186)
    const threeQuarter = stardustTint(0.75)
    expect(threeQuarter[2]).toBeGreaterThan(132)
    expect(threeQuarter[2]).toBeLessThan(255)
  })

  it('空尺寸只清屏不绘制', () => {
    const { rec } = paint(0, false, 0, true, 3, false, 0, 0)
    expect(rec.fills).toHaveLength(0)
    expect(rec.gradients).toHaveLength(0)
    expect(rec.cleared).toEqual([[0, 0, 0, 0]])
  })

  it('柔光丝带 + 四角星 + 星核：线性渐变 5 色标、每帧一个径向渐变核心、四角星随档位增多', () => {
    const low = paint(0)
    const high = paint(2)
    const top = paint(2, true)
    expect(low.rec.cleared).toEqual([[0, 0, 168, 62]])
    expect(low.ribbonFills).toHaveLength(1)
    expect(low.linear).toHaveLength(1)
    expect(low.linear[0]?.stops).toHaveLength(5)
    expect(low.linear[0]?.stops[0]).toBe('rgba(118, 186, 255, 0)')
    // Four-point stars are drawn as an eight-vertex closed polygon.
    for (const s of low.sparkleFills) expect(s.lines).toHaveLength(16)
    expect(low.sparkleFills).toHaveLength(2)
    expect(high.sparkleFills).toHaveLength(5)
    expect(top.sparkleFills).toHaveLength(6)
    expect(low.radial).toHaveLength(1)
    expect(low.radial[0]?.stops).toEqual([
      'rgba(255, 255, 255, 0.95)', 'rgba(118, 186, 255, 0.72)', 'rgba(118, 186, 255, 0)',
    ])
    expect(high.radial[0]?.stops[1]).toBe('rgba(255, 208, 132, 0.72)')
    expect(top.radial[0]?.stops[1]).toBe('rgba(255, 208, 132, 0.72)')
    expect(low.radialFills).toHaveLength(1)
    expect(low.coreFills).toHaveLength(1)
  })

  it('漂移星点：数量与亮度随档位上升，顶档再追加；颜色随档位从冷蓝到暖金', () => {
    const low = paint(0)
    const mid = paint(1)
    const high = paint(2)
    const top = paint(2, true)
    expect(low.pointFills.length).toBe(10)
    expect(mid.pointFills.length).toBeGreaterThan(low.pointFills.length)
    expect(high.pointFills.length).toBeGreaterThan(mid.pointFills.length)
    expect(top.pointFills.length).toBe(high.pointFills.length + 10)
    const alpha = (style: string): number => Number(style.slice(style.lastIndexOf(', ') + 2, -1))
    const mean = (fills: { style: string }[]): number => fills.reduce((sum, f) => sum + alpha(f.style), 0) / fills.length
    expect(mean(high.pointFills)).toBeGreaterThan(mean(low.pointFills))
    expect(low.pointFills[0]?.style).toMatch(/^rgba\(118, 186, 255, /)
    expect(mid.pointFills[0]?.style).toMatch(/^rgba\(186, 148, 255, /)
    expect(high.pointFills[0]?.style).toMatch(/^rgba\(255, 208, 132, /)
    // Star points are sprinkled across the zone; the top stop adds brighter dust.
    expect(top.pointFills.filter((f) => alpha(f.style) > 0.2).length).toBeGreaterThan(high.pointFills.filter((f) => alpha(f.style) > 0.2).length)
  })

  it('星核随档位增大并沿拇指位置移动；reducedMotion 冻结为单一静态帧', () => {
    const low = paint(1)
    const high = paint(2)
    const lowRadius = low.radialFills[0]?.arcs[0]?.[2] ?? 0
    const highRadius = high.radialFills[0]?.arcs[0]?.[2] ?? 0
    expect(highRadius).toBeGreaterThan(lowRadius)
    const lowX = low.radialFills[0]?.arcs[0]?.[0] ?? 0
    const highX = high.radialFills[0]?.arcs[0]?.[0] ?? 0
    expect(highX).toBeGreaterThan(lowX)
    // Breathing core: radius animates with time only when motion is allowed.
    const a = paint(1, false, 0, false)
    const b = paint(1, false, 500, false)
    expect(a.radialFills[0]?.arcs[0]?.[2]).not.toBe(b.radialFills[0]?.arcs[0]?.[2])
    // Reduced motion: identical frames at different timestamps.
    expect(paint(2, true, 0, true).rec.fills).toEqual(paint(2, true, 9876, true).rec.fills)
    expect(paint(2, true, 0, true).rec.gradients.map((g) => g.stops)).toEqual(paint(2, true, 9876, true).rec.gradients.map((g) => g.stops))
    // Mixing in a dragging gesture differs from the resting frame at another time.
    expect(paint(1, false, 0, false).rec.fills).not.toEqual(paint(1, false, 500, false).rec.fills)
  })

  it('单档仍绘制星尘（水平居中于轨道）', () => {
    const single = paint(0, false, 0, true, 1)
    expect(single.pointFills.length).toBe(10)
    // A single stop sits at the left rail pad (fraction 0), so the core rides it there.
    expect(single.radialFills[0]?.arcs[0]?.[0]).toBe(10)
    expect(single.sparkleFills).toHaveLength(2)
  })
})

describe('effort-slider/effects: 挂载循环', () => {
  it('主题与特效共用一条 rAF：空闲时（含显式特效静止态）零调度；ambient 预览调度一次；未注册特效不调度；卸载取消', () => {
    let rafCalls = 0
    let cancelled = 0
    let nextId = 1
    const fakeCanvas = () => {
      const { ctx } = makeContext()
      return {
        width: 0, height: 0,
        getContext: () => ctx,
        getBoundingClientRect: () => ({ width: 168, height: 62, left: 0, top: 0 }),
      }
    }
    class RO { observe(): void {} disconnect(): void {} }
    class MO { observe(): void {} disconnect(): void {} }
    ;(globalThis as { window?: unknown }).window = {
      devicePixelRatio: 1,
      matchMedia: () => ({ matches: false }),
      requestAnimationFrame: () => { rafCalls += 1; return nextId++ },
      cancelAnimationFrame: () => { cancelled += 1 },
    }
    ;(globalThis as { ResizeObserver?: unknown }).ResizeObserver = RO
    ;(globalThis as { MutationObserver?: unknown }).MutationObserver = MO
    const mount = (effect: Parameters<typeof EffortSlider>[0]['effect'], ambient = false) => {
      let tree: ReturnType<typeof create> | undefined
      act(() => {
        const make = create as unknown as (el: unknown, options: unknown) => ReturnType<typeof create>
        tree = make(createElement(EffortSlider, {
          stops: STOPS, value: 'low', thumb: { kind: 'block' }, theme: 'radiation', effect, ambient, disabled: false, onCommit: () => {}, t,
        }), { createNodeMock: (element: { type: string }) => (element.type === 'canvas' ? fakeCanvas() : null) })
      })
      return tree
    }
    // Idle real slider: theme canvas draws one static frame, no rAF scheduled.
    const before = rafCalls
    const none = mount('none')
    expect(rafCalls - before).toBe(0)
    act(() => { none?.unmount() })
    // Preview stage (ambient): the theme loop runs.
    const beforeAmbient = rafCalls
    const ambientNone = mount('none', true)
    expect(rafCalls - beforeAmbient).toBe(1)
    act(() => { ambientNone?.unmount() })
    expect(cancelled).toBeGreaterThanOrEqual(2)

    for (const effect of ['stardust', 'nova', 'aurora'] as const) {
      const beforeFx = rafCalls
      const fx = mount(effect)
      // Idle real slider: even an explicit effect draws one static frame only.
      expect(rafCalls - beforeFx).toBe(0)
      act(() => { fx?.unmount() })
    }
    const beforeAmbientFx = rafCalls
    const ambientFx = mount('stardust', true)
    // Preview ambient: track + overlay share the one loop.
    expect(rafCalls - beforeAmbientFx).toBe(1)
    act(() => { ambientFx?.unmount() })

    const beforeUnknown = rafCalls
    const unknown = mount('bogus' as Parameters<typeof EffortSlider>[0]['effect'])
    expect(rafCalls - beforeUnknown).toBe(0)
    act(() => { unknown?.unmount() })
  })
})

function paintNova(opts: {
  time: number
  burstAt: number | null
  reducedMotion?: boolean
  index?: number
  count?: number
  top?: boolean
  width?: number
  height?: number
}) {
  const { ctx, rec } = makeContext()
  const count = opts.count ?? 3
  const index = opts.index ?? count - 1
  const state: EffectDrawState = {
    fraction: count <= 1 ? 0 : index / (count - 1),
    index,
    count,
    top: opts.top ?? index === count - 1,
    dragging: false,
    reducedMotion: opts.reducedMotion ?? false,
    novaBurstAt: opts.burstAt,
  }
  drawNova(ctx, opts.width ?? 168, opts.height ?? 62, opts.time, state)
  const radialFills = rec.fills.filter((item) => item.style === '[radial]')
  const stars = rec.fills.filter((item) => item.arcs.some((a) => a[2] === 1 || a[2] === 1.6))
  const radialGradients = rec.gradients.filter((g) => g.label === 'radial')
  const ringStrokes = rec.strokes.filter((s) => s.arcs.length > 0)
  const bladeStrokes = rec.strokes.filter((s) => s.lines.length >= 4)
  return { rec, radialFills, stars, radialGradients, ringStrokes, bladeStrokes }
}

describe('effort-slider/effects: nova 一次性星爆', () => {
  it('未触发（novaBurstAt=null）与 reducedMotion 不绘制任何像素', () => {
    const idle = paintNova({ time: 1000, burstAt: null })
    expect(idle.rec.cleared).toEqual([[0, 0, 168, 62]])
    expect(idle.rec.fills).toHaveLength(0)
    expect(idle.rec.strokes).toHaveLength(0)
    expect(idle.rec.gradients).toHaveLength(0)
    const reduced = paintNova({ time: 1100, burstAt: 1000, reducedMotion: true })
    expect(reduced.rec.cleared).toEqual([[0, 0, 168, 62]])
    expect(reduced.rec.fills).toHaveLength(0)
    expect(reduced.rec.strokes).toHaveLength(0)
    expect(reduced.rec.gradients).toHaveLength(0)
  })

  it('只在 0..NOVA_DURATION_MS 窗口内播放；窗口前/后均不绘制', () => {
    expect(paintNova({ time: 900, burstAt: 1000 }).rec.fills).toHaveLength(0)
    expect(paintNova({ time: 1000 + NOVA_DURATION_MS + 1, burstAt: 1000 }).rec.fills).toHaveLength(0)
    expect(paintNova({ time: 1000 + NOVA_DURATION_MS + 1, burstAt: 1000 }).rec.strokes).toHaveLength(0)
    const active = paintNova({ time: 1100, burstAt: 1000 })
    expect(active.rec.fills.length).toBeGreaterThan(0)
    expect(active.rec.strokes.length).toBeGreaterThan(0)
  })

  it('冲击波 + 星迁 + 光刃：暖金径向闪光、双环扩张、16 颗星向核心汇聚、三道光刃', () => {
    const early = paintNova({ time: 1050, burstAt: 1000 })
    const late = paintNova({ time: 1550, burstAt: 1000 })
    for (const frame of [early, late]) {
      expect(frame.radialGradients).toHaveLength(1)
      expect(frame.radialGradients[0]?.stops[0]).toMatch(/^rgba\(255, 255, 255, /)
      expect(frame.radialGradients[0]?.stops[1]).toMatch(/^rgba\(255, 208, 132, /)
      expect(frame.radialGradients[0]?.stops[2]).toBe('rgba(255, 208, 132, 0)')
      expect(frame.radialFills).toHaveLength(1)
      expect(frame.stars).toHaveLength(16)
      for (const star of frame.stars) {
        expect(star.arcs).toHaveLength(1)
        expect(star.style).toMatch(/^rgba\(255, 244, 214, /)
      }
      expect(frame.ringStrokes).toHaveLength(2)
      for (const ring of frame.ringStrokes) {
        expect(ring.style).toMatch(/^rgba\(255, 208, 132, /)
        expect(ring.width).toBeGreaterThan(0)
      }
      expect(frame.bladeStrokes).toHaveLength(3)
      for (const blade of frame.bladeStrokes) {
        expect(blade.style).toMatch(/^rgba\(255, 244, 214, /)
        expect(blade.width).toBeGreaterThan(0)
      }
      expect(frame.rec.strokes).toHaveLength(5)
    }
    // Shockwave rings and the core flash expand as the burst progresses.
    expect(late.radialFills[0]!.arcs[0]![2]).toBeGreaterThan(early.radialFills[0]!.arcs[0]![2])
    expect(late.ringStrokes[0]!.arcs[0]![2]).toBeGreaterThan(early.ringStrokes[0]!.arcs[0]![2])
    // Light blades grow and fade (thinner strokes) over time.
    const bladeLength = (stroke: { lines: number[] }): number => {
      const [x0, y0, x1, y1] = stroke.lines as [number, number, number, number]
      return Math.hypot(x1 - x0, y1 - y0)
    }
    expect(bladeLength(late.bladeStrokes[0]!)).toBeGreaterThan(bladeLength(early.bladeStrokes[0]!))
    expect(late.bladeStrokes[0]!.width).toBeLessThan(early.bladeStrokes[0]!.width)
    expect(late.ringStrokes[0]!.width).toBeLessThan(early.ringStrokes[0]!.width)
    // Stars migrate from across the zone toward the top-stop core.
    const meanDistance = (frame: ReturnType<typeof paintNova>): number => {
      const originX = 168 - 10
      const originY = 62 * 0.62
      return frame.stars.reduce((sum, star) => {
        const [x, y] = star.arcs[0]!
        return sum + Math.hypot(x! - originX, y! - originY)
      }, 0) / frame.stars.length
    }
    expect(meanDistance(late)).toBeLessThan(meanDistance(early))
    // The burst is anchored at the top-stop core near the right rail pad.
    expect(early.radialFills[0]!.arcs[0]![0]).toBeCloseTo(158, 5)
    expect(early.radialFills[0]!.arcs[0]![1]).toBeCloseTo(62 * 0.62, 5)
  })
})

type Tree = ReturnType<typeof create>
interface NovaNode { props: Record<string, unknown> }

function installBrowser(reducedMotion: boolean) {
  let rafCalls = 0
  let cancelled = 0
  let nextId = 1
  const fakeCanvas = () => {
    const { ctx } = makeContext()
    return {
      width: 0, height: 0,
      getContext: () => ctx,
      getBoundingClientRect: () => ({ width: 168, height: 62, left: 0, top: 0 }),
    }
  }
  class RO { observe(): void {} disconnect(): void {} }
  class MO { observe(): void {} disconnect(): void {} }
  ;(globalThis as { window?: unknown }).window = {
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: reducedMotion }),
    requestAnimationFrame: () => { rafCalls += 1; return nextId++ },
    cancelAnimationFrame: () => { cancelled += 1 },
  }
  ;(globalThis as { ResizeObserver?: unknown }).ResizeObserver = RO
  ;(globalThis as { MutationObserver?: unknown }).MutationObserver = MO
  const make = create as unknown as (el: unknown, options: unknown) => Tree
  const options = { createNodeMock: (element: { type: string }) => (element.type === 'canvas' ? fakeCanvas() : null) }
  const element = (value: string) => createElement(EffortSlider, {
    stops: STOPS, value, thumb: { kind: 'block' }, theme: 'radiation', effect: 'nova', disabled: false, onCommit: () => {}, t,
  })
  const mount = (value: string): Tree => {
    let tree: Tree | undefined
    act(() => { tree = make(element(value), options) })
    return tree as Tree
  }
  const update = (tree: Tree, value: string): void => {
    act(() => { (tree as unknown as { update(el: unknown): void }).update(element(value)) })
  }
  return { mount, update, counts: () => ({ rafCalls, cancelled }) }
}

describe('effort-slider/effects: nova 触发守卫（非顶→顶）', () => {
  it('非顶→顶触发一次；已在顶打开不触发；离开顶重新 arm 且清旧星爆；再次到顶重新触发', () => {
    const browser = installBrowser(false)
    const tree = browser.mount('low')
    let json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-effect']).toBe('nova')
    expect(json.props['data-top']).toBe('0')
    expect(json.props['data-nova-armed']).toBe('1')
    expect(json.props['data-nova-burst']).toBe('0')

    browser.update(tree, 'high')
    json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('1')
    expect(json.props['data-nova-armed']).toBe('0')
    expect(json.props['data-nova-burst']).toBe('1')

    // Staying on the top stop never re-triggers (armed remains consumed).
    browser.update(tree, 'high')
    json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('1')
    expect(json.props['data-nova-armed']).toBe('0')
    expect(json.props['data-nova-burst']).toBe('1')

    // Leaving the top stop re-arms and clears the finished/stale burst.
    browser.update(tree, 'low')
    json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('0')
    expect(json.props['data-nova-armed']).toBe('1')
    expect(json.props['data-nova-burst']).toBe('0')

    // Returning to the top fires a fresh burst.
    browser.update(tree, 'high')
    json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('1')
    expect(json.props['data-nova-armed']).toBe('0')
    expect(json.props['data-nova-burst']).toBe('1')
    act(() => { tree.unmount() })

    // Re-opening the menu while already on the top stop stays inert.
    const reopened = browser.mount('high')
    json = reopened.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('1')
    expect(json.props['data-nova-armed']).toBe('0')
    expect(json.props['data-nova-burst']).toBe('0')
    browser.update(reopened, 'high')
    json = reopened.toJSON() as unknown as NovaNode
    expect(json.props['data-nova-burst']).toBe('0')
    act(() => { reopened.unmount() })
    expect(browser.counts().cancelled).toBeGreaterThanOrEqual(2)
  })

  it('reducedMotion 下非顶→顶不播星爆，且不调度任何 rAF', () => {
    const browser = installBrowser(true)
    const tree = browser.mount('low')
    let json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('0')
    expect(json.props['data-nova-armed']).toBe('1')
    expect(json.props['data-nova-burst']).toBe('0')
    browser.update(tree, 'high')
    json = tree.toJSON() as unknown as NovaNode
    expect(json.props['data-top']).toBe('1')
    expect(json.props['data-nova-armed']).toBe('0')
    expect(json.props['data-nova-burst']).toBe('0')
    expect(browser.counts().rafCalls).toBe(0)
    act(() => { tree.unmount() })
  })
})

function paintAurora(opts: {
  time: number
  burstAt?: number | null
  reducedMotion?: boolean
  index?: number
  count?: number
  top?: boolean
}) {
  const { ctx, rec } = makeContext()
  const count = opts.count ?? 3
  const index = opts.index ?? count - 1
  const state: EffectDrawState = {
    fraction: count <= 1 ? 0 : index / (count - 1),
    index,
    count,
    top: opts.top ?? index === count - 1,
    dragging: false,
    reducedMotion: opts.reducedMotion ?? false,
    novaBurstAt: opts.burstAt ?? null,
  }
  drawAurora(ctx, 168, 62, opts.time, state)
  return rec
}

describe('effort-slider/effects: aurora = stardust + nova 合成层', () => {
  it('注册为独立特效；渲染带 data-effect=aurora 与唯一 [data-effect-layer=aurora]', () => {
    const { tree, json } = renderSlider('aurora', 'harness')
    expect(json.props['data-effect']).toBe('aurora')
    expect(json.props['data-theme']).toBe('harness')
    expect(json.props.role).toBe('slider')
    const layers = findAll(json, (n) => n.props['data-effect-layer'] !== undefined)
    expect(layers).toHaveLength(1)
    expect(layers[0]?.props['data-effect-layer']).toBe('aurora')
    act(() => { tree?.unmount() })
  })

  it('无星爆时只画常驻星尘：输出与 drawStardust 完全一致', () => {
    const idle = paintAurora({ time: 1200, burstAt: null })
    const { ctx, rec: star } = makeContext()
    const state: EffectDrawState = { fraction: 1, index: 2, count: 3, top: true, dragging: false, reducedMotion: false, novaBurstAt: null }
    drawStardust(ctx, 168, 62, 1200, state)
    expect(idle.cleared).toEqual([[0, 0, 168, 62]])
    expect(idle.fills).toEqual(star.fills)
    expect(idle.strokes).toHaveLength(0)
    expect(idle.gradients.map((g) => g.stops)).toEqual(star.gradients.map((g) => g.stops))
  })

  it('星爆窗口内叠加而不清掉星尘：丝带/四角星/星核与冲击波/星迁/光刃同时存在', () => {
    const aurora = paintAurora({ time: 1100, burstAt: 1000 })
    const idle = paintAurora({ time: 1100, burstAt: null })
    const { ctx, rec: nova } = makeContext()
    drawNova(ctx, 168, 62, 1100, { fraction: 1, index: 2, count: 3, top: true, dragging: false, reducedMotion: false, novaBurstAt: 1000 })
    // Only one clear per frame, even though both layers compose on the same buffer.
    expect(aurora.cleared).toEqual([[0, 0, 168, 62]])
    // The ambient stardust frames survive untouched underneath the burst.
    expect(aurora.fills.slice(0, idle.fills.length)).toEqual(idle.fills)
    expect(aurora.fills.slice(idle.fills.length)).toEqual(nova.fills)
    expect(aurora.fills).toHaveLength(idle.fills.length + nova.fills.length)
    // Ambient linear-gradient ribbon + core radial, plus nova's flash radial.
    expect(aurora.fills.some((f) => f.style === '[linear]')).toBe(true)
    expect(aurora.fills.filter((f) => f.style === '[radial]')).toHaveLength(2)
    expect(aurora.gradients.filter((g) => g.label === 'radial')).toHaveLength(2)
    expect(aurora.gradients.filter((g) => g.label === 'linear')).toHaveLength(1)
    // Nova's two shockwave rings + three light blades are stroked over the dust.
    expect(aurora.strokes).toHaveLength(5)
    expect(aurora.strokes.filter((s) => s.arcs.length > 0)).toHaveLength(2)
    expect(aurora.strokes.filter((s) => s.lines.length >= 4)).toHaveLength(3)
    expect(aurora.fills.filter((f) => f.style.startsWith('rgba(255, 244, 214'))).toHaveLength(16)
  })

  it('星爆结束或 reducedMotion 时只剩静态星尘：无星爆描边、无第二径向渐变', () => {
    const finished = paintAurora({ time: 1000 + NOVA_DURATION_MS + 1, burstAt: 1000 })
    expect(finished.strokes).toHaveLength(0)
    expect(finished.gradients.filter((g) => g.label === 'radial')).toHaveLength(1)
    expect(finished.fills.some((f) => f.style === '[linear]')).toBe(true)
    expect(finished.fills.filter((f) => f.style.startsWith('rgba(255, 244, 214'))).toHaveLength(0)

    const frozen = paintAurora({ time: 1080, burstAt: 1000, reducedMotion: true })
    const { ctx, rec: star } = makeContext()
    drawStardust(ctx, 168, 62, 1080, { fraction: 1, index: 2, count: 3, top: true, dragging: false, reducedMotion: true, novaBurstAt: 1000 })
    expect(frozen.strokes).toHaveLength(0)
    expect(frozen.fills).toEqual(star.fills)
    const frozenAgain = paintAurora({ time: 9876, burstAt: 1000, reducedMotion: true })
    expect(frozenAgain.fills).toEqual(frozen.fills)
  })
})
