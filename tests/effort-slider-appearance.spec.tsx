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
import { DEFAULT_APPEARANCE, RUNNER_IDS, SLIDER_THUMBS, type RunnerId } from '../src/slider-appearance.ts'
import { THEMES, resolveTheme } from '../src/client/effort-slider/themes/index.ts'
import { drawMosaic, MOSAIC_THEME, MOSAIC_THEME_ID } from '../src/client/effort-slider/themes/mosaic.tsx'
import { drawNeon, NEON_CSS, NEON_THEME, NEON_THEME_ID } from '../src/client/effort-slider/themes/neon.tsx'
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

function renderSlider(thumb: Parameters<typeof EffortSlider>[0]['thumb'], theme?: Parameters<typeof EffortSlider>[0]['theme']) {
  let tree: ReturnType<typeof create> | undefined
  act(() => {
    tree = create(createElement(EffortSlider, {
      stops: STOPS, value: 'low', thumb, theme, disabled: false, onCommit: () => {}, t,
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
    expect(openai).toContain(`.dsh-tl-runner-openai { animation: ${runnerKeyframes('openai')} 0.72s steps(16, end) infinite alternate; }`)
    expect(openai).toContain('@keyframes dsh-tl-runner-openai-cycle { from { background-position-x: 0; } to { background-position-x: -536px; } }')
    expect(openai).toContain('.dsh-tl-zone[data-drag="1"] .dsh-tl-runner-openai { animation-duration: 0.42s; transition: none; }')
    expect(openai).toContain('@media (prefers-reduced-motion: reduce) { .dsh-tl-runner-openai { animation: none; } }')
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
      sliderTheme: 'neon', sliderEffect: 'stardust', sliderThumb: 'block',
    })
    expect(sliderAppearanceOf({ sliderTheme: 'bogus', sliderThumb: 'openai' })).toEqual({
      sliderTheme: 'radiation', sliderEffect: 'none', sliderThumb: 'openai',
    })
  })
})

describe('effort-slider/themes: 主题轴注册与渲染', () => {
  it('注册表按 id 暴露主题、每个已注册主题都在外观模型的合法主题表内', () => {
    expect(Object.keys(THEMES)).toEqual(['radiation', 'mosaic', 'neon'])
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

  it('neon 渲染强调色胶囊、满档擦除层与星尘 canvas，不回退到 radiation/neon 未知值', () => {
    const { tree, json } = renderSlider({ kind: 'runner', id: 'deepseek' }, 'neon')
    expect(json.props['data-theme']).toBe('neon')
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

  it('drawNeon：档位越高星尘越多越亮；顶档更亮；reduced-motion 冻结时间', () => {
    function paint(index: number, top = false, time = 0, reducedMotion = true) {
      const rects: { x: number; y: number; w: number; h: number; style: string; alpha: number }[] = []
      const ctx = {
        fillStyle: '',
        clearRect: () => {},
        fillRect(x: number, y: number, w: number, h: number) {
          const m = /rgba\([^)]*?,\s*([0-9.]+)\)/.exec(String(ctx.fillStyle))
          rects.push({ x, y, w, h, style: String(ctx.fillStyle), alpha: m ? Number(m[1]) : 1 })
        },
      }
      const state: ThemeDrawState = {
        fraction: index / 4, index, count: 5, top, dragging: false, reducedMotion,
      }
      drawNeon(ctx as unknown as CanvasRenderingContext2D, 160, 24, time, state)
      const meanAlpha = rects.reduce((s, r) => s + r.alpha, 0) / Math.max(1, rects.length)
      return { rects, meanAlpha }
    }
    const low = paint(1)
    const high = paint(3)
    const top = paint(4, true)
    expect(low.rects.length).toBeGreaterThan(0)
    expect(high.rects.length).toBeGreaterThan(low.rects.length)
    expect(high.meanAlpha).toBeGreaterThan(low.meanAlpha)
    expect(top.meanAlpha).toBeGreaterThanOrEqual(high.meanAlpha)
    expect(paint(2, false, 0).rects).toEqual(paint(2, false, 9876).rects)
    expect(paint(2, false, 0, false).rects).not.toEqual(paint(2, false, 9876, false).rects)
  })
})
