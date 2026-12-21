/**
 * RS-10: the 「滑条外观」 settings group — live preview stage, four theme
 * radio cards, replay/reset, and the settings-card wiring (optimistic write +
 * readonly). The preview is local-only: committing on it never calls write.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { ThinkingLevelsCard } from '../src/client/card.tsx'
import { FamilySettingsSection } from '../src/client/family-tab.tsx'
import { SliderAppearanceDrawer } from '../src/client/slider-appearance-drawer.tsx'
import { SliderAppearanceCard, APPEARANCE_RESET_FIELDS, PALETTE_RESET_FIELDS } from '../src/client/appearance-card.tsx'
import type { SliderAppearanceField } from '../src/client/appearance-card.tsx'
import { SliderPreview, PREVIEW_STOPS } from '../src/client/preview.tsx'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { DEFAULT_APPEARANCE, DEFAULT_PALETTE, SLIDER_NEON_CONTENTS, SLIDER_EFFECTS, SLIDER_PARTICLE_SHAPES, SLIDER_THEMES, SLIDER_THUMBS, SLIDER_TICKS } from '../src/slider-appearance.ts'

const t = (key: string): string => key
const headChildren: { tag: string; id: string; textContent: string }[] = []
;(globalThis as { document?: unknown }).document = {
  documentElement: { lang: 'en' },
  getElementById: (id: string) => headChildren.find((el) => el.id === id) ?? null,
  createElement: (tag: string) => ({ tag, id: '', textContent: '' }),
  head: { appendChild: (el: { tag: string; id: string; textContent: string }) => { headChildren.push(el) } },
}

interface Node { type: string; props: Record<string, unknown>; children: (Node | string)[] | null }

function walk(node: unknown, visit: (n: Node) => void): void {
  if (node === null || node === undefined || typeof node === 'string') return
  if (Array.isArray(node)) { for (const child of node) walk(child, visit); return }
  const json = node as Node
  visit(json)
  if (Array.isArray(json.children)) walk(json.children, visit)
}

function findAll(root: unknown, pred: (n: Node) => boolean): Node[] {
  const out: Node[] = []
  walk(root, (n) => { if (pred(n)) out.push(n) })
  return out
}

interface Write { field: string; value: unknown }

/** Renderer surface used here: JSON tree plus typed component lookup. */
type Renderer = ReturnType<typeof create> & {
  root: { findByType(type: unknown): { props: Record<string, unknown> } }
}
const freshTree = (): Renderer => undefined as unknown as Renderer
const makeTree = (element: unknown): Renderer => create(element) as unknown as Renderer

function renderCard(value: unknown, opts: { readonly?: boolean; writes?: Write[] } = {}) {
  const writes = opts.writes ?? []
  let tree = freshTree()
  act(() => {
    tree = makeTree(createElement(SliderAppearanceCard, {
      value,
      write: (field: SliderAppearanceField, v: unknown) => { writes.push({ field, value: v }) },
      readonly: opts.readonly ?? false,
      t,
    }))
  })
  return { tree, writes, json: tree.toJSON() }
}

describe('SliderPreview: live stage', () => {
  it('示例 stops 固定为 off/low/high/max，初始 high，data-preview 标记存在', () => {
    expect(PREVIEW_STOPS.map((s) => s.id)).toEqual(['off', 'low', 'high', 'max'])
    expect(PREVIEW_STOPS.map((s) => s.name)).toEqual(['Off', 'Low', 'High', 'Max'])
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderPreview, { theme: 'mosaic', effect: 'stardust', t })) })
    const json = tree.toJSON() as Node
    expect(json.props['data-preview']).toBe('slider')
    expect(json.props['data-preview-value']).toBe('high')
    const sliders = findAll(json, (n) => n.props.role === 'slider')
    expect(sliders).toHaveLength(1)
    expect(sliders[0]?.props['data-theme']).toBe('mosaic')
    expect(sliders[0]?.props['data-effect']).toBe('stardust')
    expect(sliders[0]?.props['aria-valuenow']).toBe(2)
    expect(sliders[0]?.props['aria-valuetext']).toBe('High')
    expect(findAll(json, (n) => n.props['data-effect-layer'] === 'stardust')).toHaveLength(1)
    const names = findAll(json, (n) => n.type === 'div' && typeof n.children?.[0] === 'string').map((n) => n.children?.[0])
    expect(names).toEqual(expect.arrayContaining(['Off', 'Low', 'High', 'Max']))
    act(() => { tree.unmount() })
  })

  it('onCommit 只更新本地 value（不回调外部）；replayKey 重挂载滑块', () => {
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderPreview, { theme: 'radiation', replayKey: 0, t })) })
    const before = tree.root.findByType(EffortSlider)
    act(() => { (before.props['onCommit'] as (id: string) => void)('max') })
    let json = tree.toJSON() as Node
    expect(json.props['data-preview-value']).toBe('max')
    expect(findAll(json, (n) => n.props.role === 'slider')[0]?.props['aria-valuetext']).toBe('Max')
    const pressed = tree.root.findByType(EffortSlider)
    act(() => { tree.update(createElement(SliderPreview, { theme: 'radiation', replayKey: 1, t })) })
    const remounted = tree.root.findByType(EffortSlider)
    expect(remounted).not.toBe(pressed)
    json = tree.toJSON() as Node
    expect(json.props['data-preview-replay']).toBe(1)
    expect(json.props['data-preview-value']).toBe('max')
    act(() => { tree.unmount() })
  })
})

describe('SliderAppearanceCard: 主题卡 + 恢复默认 + 只读', () => {
  it('默认外观选中 radiation；4 张主题卡 role=radio，文案来自 10 语键', () => {
    const { tree, json } = renderCard({})
    const card = findAll(json, (n) => n.props['data-appearance-card'] === 'slider')
    expect(card).toHaveLength(1)
    expect(findAll(json, (n) => n.props['data-preview'] === 'slider')).toHaveLength(1)
    const radios = findAll(json, (n) => n.props.role === 'radio' && n.props['data-theme-card'] !== undefined)
    expect(radios.map((r) => r.props['data-theme-card'])).toEqual([...SLIDER_THEMES])
    for (const radio of radios) {
      expect(radio.type).toBe('button')
      expect(radio.props['aria-checked']).toBe(radio.props['data-theme-card'] === 'radiation')
      expect(radio.props['disabled']).toBe(false)
      expect(radio.children?.[0]).toBe(`appearance.theme.${String(radio.props['data-theme-card'])}`)
    }
    // themes, effects, thumbs, ticks and particle shapes.
    expect(findAll(json, (n) => n.props['role'] === 'radiogroup')).toHaveLength(5)
    act(() => { tree.unmount() })
  })

  it('点主题卡调用 write(sliderTheme, v)；当前值生效后 aria-checked 与预览 data-theme 跟随', () => {
    const { tree, writes, json } = renderCard({ sliderTheme: 'radiation' })
    for (const theme of SLIDER_THEMES) {
      const card = findAll(json, (n) => n.props['data-theme-card'] === theme)[0]
      act(() => { (card?.props['onClick'] as () => void)() })
    }
    expect(writes).toEqual(SLIDER_THEMES.map((theme) => ({ field: 'sliderTheme', value: theme })))
    act(() => { tree.unmount() })

    const selected = renderCard({ sliderTheme: 'neon' })
    const radios = findAll(selected.json, (n) => n.props.role === 'radio' && n.props['data-theme-card'] !== undefined)
    expect(radios.map((r) => r.props['aria-checked'])).toEqual(SLIDER_THEMES.map((id) => id === 'neon'))
    expect(findAll(selected.json, (n) => n.props.role === 'slider')[0]?.props['data-theme']).toBe('neon')
    act(() => { selected.tree.unmount() })
  })

  it('拖预览只改本地值，不调用 write（theme/effect/thumb 均不被写）', () => {
    const { tree, writes, json } = renderCard({ sliderTheme: 'harness', sliderEffect: 'aurora', sliderThumb: 'block' })
    const slider = tree.root.findByType(EffortSlider)
    const commit = slider.props['onCommit'] as (id: string) => void
    act(() => { commit('off'); commit('low'); commit('max') })
    expect(writes).toEqual([])
    const after = tree.toJSON() as Node
    const previewAfter = findAll(after, (n) => n.props['data-preview'] === 'slider')[0]
    expect(previewAfter?.props['data-preview-value']).toBe('max')
    expect(findAll(after, (n) => n.props.role === 'slider')[0]?.props['aria-valuetext']).toBe('Max')
    expect(findAll(json, (n) => n.props.role === 'slider')[0]?.props['data-theme']).toBe('harness')
    act(() => { tree.unmount() })
  })

  it('恢复默认写回 DEFAULT_APPEARANCE 全部 11 字段（三轴 + 七字段配色 + 霓虹内容特效）', () => {
    const { tree, writes, json } = renderCard({ sliderTheme: 'neon', sliderEffect: 'nova', sliderThumb: 'claude', sliderColorStart: '#ff0000', sliderColorMid: '#00ff00', sliderColorMax: '#0000ff', sliderTicks: 'hidden', sliderModelRing: true, sliderParticleShape: 'custom', sliderParticleSymbol: '★', sliderNeonContent: 'stars' })
    const reset = findAll(json, (n) => n.props['data-appearance-reset'] !== undefined)[0]
    expect(reset?.props['disabled']).toBe(false)
    act(() => { (reset?.props['onClick'] as () => void)() })
    expect(writes).toEqual([
      { field: 'sliderTheme', value: DEFAULT_APPEARANCE.sliderTheme },
      { field: 'sliderEffect', value: DEFAULT_APPEARANCE.sliderEffect },
      { field: 'sliderThumb', value: DEFAULT_APPEARANCE.sliderThumb },
      { field: 'sliderColorStart', value: DEFAULT_APPEARANCE.sliderColorStart },
      { field: 'sliderColorMid', value: DEFAULT_APPEARANCE.sliderColorMid },
      { field: 'sliderColorMax', value: DEFAULT_APPEARANCE.sliderColorMax },
      { field: 'sliderTicks', value: DEFAULT_APPEARANCE.sliderTicks },
      { field: 'sliderModelRing', value: DEFAULT_APPEARANCE.sliderModelRing },
      { field: 'sliderParticleShape', value: DEFAULT_APPEARANCE.sliderParticleShape },
      { field: 'sliderParticleSymbol', value: DEFAULT_APPEARANCE.sliderParticleSymbol },
      { field: 'sliderNeonContent', value: DEFAULT_APPEARANCE.sliderNeonContent },
    ])
    expect(writes.map((w) => w.value)).toEqual(['radiation', 'none', 'auto', '', '', '', 'lit', false, 'circle', '✦', 'bubbles'])
    act(() => { tree.unmount() })
  })

  it('重播只递增本地 replayKey，不写宿主', () => {
    const { tree, writes, json } = renderCard({})
    const previewBefore = findAll(json, (n) => n.props['data-preview'] === 'slider')[0]
    expect(previewBefore?.props['data-preview-replay']).toBe(0)
    const replay = findAll(json, (n) => n.props['data-appearance-replay'] !== undefined)[0]
    act(() => { (replay?.props['onClick'] as () => void)() })
    const after = tree.toJSON() as Node
    expect(findAll(after, (n) => n.props['data-preview'] === 'slider')[0]?.props['data-preview-replay']).toBe(1)
    expect(writes).toEqual([])
    act(() => { tree.unmount() })
  })

  it('readonly 时全部控件禁用，直接触发 onClick 也不写值、不重播', () => {
    const { tree, writes, json } = renderCard({ sliderTheme: 'mosaic' }, { readonly: true })
    const radios = findAll(json, (n) => n.props.role === 'radio')
    expect(radios.every((r) => r.props['disabled'] === true)).toBe(true)
    const reset = findAll(json, (n) => n.props['data-appearance-reset'] !== undefined)[0]
    const replay = findAll(json, (n) => n.props['data-appearance-replay'] !== undefined)[0]
    expect(reset?.props['disabled']).toBe(true)
    expect(replay?.props['disabled']).toBe(true)
    for (const radio of radios) act(() => { (radio.props['onClick'] as () => void)() })
    act(() => { (reset?.props['onClick'] as () => void)() })
    act(() => { (replay?.props['onClick'] as () => void)() })
    expect(writes).toEqual([])
    const after = tree.toJSON() as Node
    expect(findAll(after, (n) => n.props['data-preview'] === 'slider')[0]?.props['data-preview-replay']).toBe(0)
    act(() => { tree.unmount() })
  })

  it('渲染 4 个特效 chip 与 12 个滑块选项（auto/block/10 runner），选中态与预览一致', () => {
    const { tree, json } = renderCard({ sliderTheme: 'neon', sliderEffect: 'stardust', sliderThumb: 'claude' })
    const effects = findAll(json, (n) => n.props.role === 'radio' && n.props['data-effect'] !== undefined)
    expect(effects.map((r) => r.props['data-effect'])).toEqual([...SLIDER_EFFECTS])
    expect(effects.map((r) => r.props['aria-checked'])).toEqual(SLIDER_EFFECTS.map((id) => id === 'stardust'))
    for (const r of effects) expect(r.children?.[0]).toBe(`appearance.effect.${String(r.props['data-effect'])}`)
    const thumbs = findAll(json, (n) => n.props.role === 'radio' && n.props['data-thumb'] !== undefined)
    expect(thumbs.map((r) => r.props['data-thumb'])).toEqual([...SLIDER_THUMBS])
    expect(thumbs.map((r) => r.props['aria-checked'])).toEqual(SLIDER_THUMBS.map((id) => id === 'claude'))
    for (const r of thumbs) expect(r.children?.[0]).toBe(`appearance.thumb.${String(r.props['data-thumb'])}`)
    const slider = findAll(json, (n) => n.props.role === 'slider')[0]
    expect(slider?.props['data-effect']).toBe('stardust')
    expect(slider?.props['data-thumb']).toBe('claude')
    act(() => { tree.unmount() })
  })

  it('点特效/滑块选项逐一调用 write(sliderEffect|sliderThumb, v)', () => {
    const { tree, writes, json } = renderCard({})
    for (const effect of SLIDER_EFFECTS) {
      const b = findAll(json, (n) => n.props['data-effect'] === effect && n.props.role === 'radio')[0]
      act(() => { (b?.props['onClick'] as () => void)() })
    }
    for (const thumb of SLIDER_THUMBS) {
      const b = findAll(json, (n) => n.props['data-thumb'] === thumb && n.props.role === 'radio')[0]
      act(() => { (b?.props['onClick'] as () => void)() })
    }
    expect(writes).toEqual([
      ...SLIDER_EFFECTS.map((value) => ({ field: 'sliderEffect', value })),
      ...SLIDER_THUMBS.map((value) => ({ field: 'sliderThumb', value })),
    ])
    act(() => { tree.unmount() })
  })

  it('当前值回显：aria-checked 与预览 data-effect/data-thumb 跟随', () => {
    const { tree, json } = renderCard({ sliderEffect: 'aurora', sliderThumb: 'block' })
    const selectedEffect = findAll(json, (n) => n.props.role === 'radio' && n.props['data-effect'] !== undefined && n.props['aria-checked'] === true)
    expect(selectedEffect.map((r) => r.props['data-effect'])).toEqual(['aurora'])
    const selectedThumb = findAll(json, (n) => n.props.role === 'radio' && n.props['data-thumb'] !== undefined && n.props['aria-checked'] === true)
    expect(selectedThumb.map((r) => r.props['data-thumb'])).toEqual(['block'])
    const slider = findAll(json, (n) => n.props.role === 'slider')[0]
    expect(slider?.props['data-effect']).toBe('aurora')
    expect(slider?.props['data-thumb']).toBe('block')
    act(() => { tree.unmount() })
  })

  it('readonly 时特效/滑块选项禁用且不写值', () => {
    const { tree, writes, json } = renderCard({ sliderEffect: 'stardust', sliderThumb: 'openai' }, { readonly: true })
    const options = findAll(json, (n) => n.props.role === 'radio' && (n.props['data-effect'] !== undefined || n.props['data-thumb'] !== undefined))
    expect(options).toHaveLength(SLIDER_EFFECTS.length + SLIDER_THUMBS.length)
    expect(options.every((b) => b.props['disabled'] === true)).toBe(true)
    for (const b of options) act(() => { (b.props['onClick'] as () => void)() })
    expect(writes).toEqual([])
    act(() => { tree.unmount() })
  })
})

describe('SliderAppearanceDrawer 接线：特效与滑块选择器', () => {
  function renderSettings(value: Record<string, unknown>) {
    const writes: Write[] = []
    const tlSnap = { status: 'ready', value, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const tlScope = {
      getSnapshot: () => tlSnap,
      subscribe: () => () => {},
      set: (field: string, v: unknown) => { writes.push({ field, value: v }); return Promise.resolve(true) },
      unset: () => Promise.resolve(true),
    }
    const piSnap = { status: 'ready', value: { mode: 'host', providers: {} }, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const piAiScope = {
      getSnapshot: () => piSnap,
      subscribe: () => () => {},
      set: () => Promise.resolve(true),
      unset: () => Promise.resolve(true),
    }
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderAppearanceDrawer as never, { t, scope: tlScope, piAiScope, initialOpen: true } as never)) })
    return { tree, writes, json: tree.toJSON() }
  }

  it('设置卡点特效/滑块经 writeTl 写入 scope 并可乐观更新', async () => {
    const { tree, writes, json } = renderSettings({ takeoverUi: true, sliderEffect: 'none', sliderThumb: 'auto' })
    const stardust = findAll(json, (n) => n.props['data-effect'] === 'stardust' && n.props.role === 'radio')[0]
    act(() => { (stardust?.props['onClick'] as () => void)() })
    expect(writes).toContainEqual({ field: 'sliderEffect', value: 'stardust' })
    const updated = tree.toJSON() as Node
    expect(findAll(updated, (n) => n.props.role === 'slider')[0]?.props['data-effect']).toBe('stardust')
    const block = findAll(updated, (n) => n.props['data-thumb'] === 'block' && n.props.role === 'radio')[0]
    act(() => { (block?.props['onClick'] as () => void)() })
    expect(writes).toContainEqual({ field: 'sliderThumb', value: 'block' })
    const updated2 = tree.toJSON() as Node
    expect(findAll(updated2, (n) => n.props.role === 'slider')[0]?.props['data-thumb']).toBe('block')
    await act(async () => { await Promise.resolve(); await Promise.resolve() })
    act(() => { tree.unmount() })
  })
})

describe('SliderAppearanceDrawer 接线：滑条外观组', () => {
  function renderSettings(value: Record<string, unknown>) {
    const writes: Write[] = []
    const tlSnap = { status: 'ready', value, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const tlScope = {
      getSnapshot: () => tlSnap,
      subscribe: () => () => {},
      set: (field: string, v: unknown) => { writes.push({ field, value: v }); return Promise.resolve(true) },
      unset: () => Promise.resolve(true),
    }
    const piSnap = { status: 'ready', value: { mode: 'host', providers: {} }, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const piAiScope = {
      getSnapshot: () => piSnap,
      subscribe: () => () => {},
      set: () => Promise.resolve(true),
      unset: () => Promise.resolve(true),
    }
    let tree = freshTree()
    act(() => {
      tree = makeTree(createElement(SliderAppearanceDrawer as never, { t, scope: tlScope, piAiScope, initialOpen: true } as never))
    })
    return { tree, writes, json: tree.toJSON() }
  }

  it('设置卡渲染滑条外观组（预览 + 4 主题卡），点主题卡经 writeTl 写入 scope 并可乐观更新', async () => {
    const { tree, writes, json } = renderSettings({ takeoverUi: true, sliderTheme: 'radiation' })
    const group = findAll(json, (n) => n.props['data-appearance-card'] === 'slider')
    expect(group).toHaveLength(1)
    expect(findAll(json, (n) => n.props['data-preview'] === 'slider')).toHaveLength(1)
    expect(findAll(json, (n) => n.props.role === 'radio' && n.props['data-theme-card'] !== undefined).map((n) => n.props['data-theme-card'])).toEqual([...SLIDER_THEMES])
    const neon = findAll(json, (n) => n.props['data-theme-card'] === 'neon')[0]
    // Synchronous act flushes only the optimistic overlay (before the scope promise settles).
    act(() => { (neon?.props['onClick'] as () => void)() })
    expect(writes).toContainEqual({ field: 'sliderTheme', value: 'neon' })
    const updated = tree.toJSON() as Node
    expect(findAll(updated, (n) => n.props.role === 'slider')[0]?.props['data-theme']).toBe('neon')
    expect(findAll(updated, (n) => n.props['data-theme-card'] === 'neon')[0]?.props['aria-checked']).toBe(true)
    await act(async () => { await Promise.resolve(); await Promise.resolve() })
    // The stub scope never changes its snapshot, so the overlay clears back to the stored value.
    const settled = tree.toJSON() as Node
    expect(findAll(settled, (n) => n.props.role === 'slider')[0]?.props['data-theme']).toBe('radiation')
    act(() => { tree.unmount() })
  })

  it('只读 scope 下外观组控件全部禁用', () => {
    const writes: Write[] = []
    const tlSnap = { status: 'ready', value: {}, revision: 1, writable: false, base: {}, user: {}, mode: 'host' }
    const tlScope = {
      getSnapshot: () => tlSnap,
      subscribe: () => () => {},
      set: (field: string, v: unknown) => { writes.push({ field, value: v }); return Promise.resolve(true) },
      unset: () => Promise.resolve(true),
    }
    const piSnap = { status: 'ready', value: { mode: 'host', providers: {} }, revision: 1, writable: false, base: {}, user: {}, mode: 'host' }
    const piAiScope = {
      getSnapshot: () => piSnap,
      subscribe: () => () => {},
      set: () => Promise.resolve(true),
      unset: () => Promise.resolve(true),
    }
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderAppearanceDrawer as never, { t, scope: tlScope, piAiScope, initialOpen: true } as never)) })
    const json = tree.toJSON() as Node
    const radios = findAll(json, (n) => n.props.role === 'radio')
    expect(radios.length).toBeGreaterThanOrEqual(4)
    expect(radios.every((r) => r.props['disabled'] === true)).toBe(true)
    act(() => { tree.unmount() })
  })
})

describe('SliderAppearanceCard: 配色与刻度组（RS-16）', () => {
  const change = (el: Node | undefined, value: string) => {
    act(() => { (el?.props['onChange'] as (event: unknown) => void)({ target: { value } }) })
  }
  const click = (el: Node | undefined) => {
    act(() => { (el?.props['onClick'] as () => void)() })
  }
  const byProp = (root: unknown, prop: string, value?: unknown) =>
    findAll(root, (n) => n.props[prop] !== undefined && (value === undefined || n.props[prop] === value))

  it('默认渲染：三段颜色为空并提供取色器/hex 文本/跟随主题；刻度三态、彩环开关、四形状、符号与恢复配色默认齐备', () => {
    const { tree, json } = renderCard({})
    for (const field of ['sliderColorStart', 'sliderColorMid', 'sliderColorMax']) {
      const text = byProp(json, 'data-color-text', field)[0]
      expect(text?.type).toBe('input')
      expect(text?.props.value).toBe('')
      expect(text?.props.disabled).toBe(false)
      expect(text?.props.placeholder).toBe('#rrggbb')
      const picker = byProp(json, 'data-color-picker', field)[0]
      expect(picker?.type).toBe('input')
      expect(picker?.props.type).toBe('color')
      expect(String(picker?.props.value)).toMatch(/^#[0-9a-f]{6}$/)
      expect(picker?.props.disabled).toBe(false)
      expect(byProp(json, 'data-color-clear', field)[0]?.props.disabled).toBe(false)
    }
    const ticks = byProp(json, 'data-tick-option')
    expect(ticks.map((n) => n.props['data-tick-option'])).toEqual([...SLIDER_TICKS])
    expect(ticks.map((n) => n.props['aria-checked'])).toEqual([true, false, false])
    expect(ticks.map((n) => n.children?.[0])).toEqual(['appearance.tick.lit', 'appearance.tick.same', 'appearance.tick.hidden'])
    const ring = byProp(json, 'data-model-ring-toggle')[0]
    expect(ring?.props.role).toBe('switch')
    expect(ring?.props['aria-checked']).toBe(false)
    expect(ring?.children?.[0]).toBe('appearance.ring')
    const shapes = byProp(json, 'data-particle-shape-option')
    expect(shapes.map((n) => n.props['data-particle-shape-option'])).toEqual([...SLIDER_PARTICLE_SHAPES])
    expect(shapes.map((n) => n.props['aria-checked'])).toEqual([true, false, false, false])
    expect(shapes.map((n) => n.children?.[0])).toEqual(['appearance.shape.circle', 'appearance.shape.diamond', 'appearance.shape.star4', 'appearance.shape.custom'])
    const symbol = byProp(json, 'data-particle-symbol')[0]
    expect(symbol?.props.value).toBe('✦')
    expect(symbol?.props.disabled).toBe(false)
    expect(byProp(json, 'data-palette-reset')[0]?.props.disabled).toBe(false)
    expect(byProp(json, 'data-appearance-palette')).toHaveLength(1)
    act(() => { tree.unmount() })
  })

  it('三段颜色：取色器与合法 hex 写规整小写值；非法草稿不写并可回退；跟随主题清空写空串', () => {
    const { tree, writes, json } = renderCard({})
    change(byProp(json, 'data-color-picker', 'sliderColorStart')[0], '#FF0000')
    change(byProp(json, 'data-color-text', 'sliderColorMid')[0], '#00FF88')
    expect(writes).toEqual([
      { field: 'sliderColorStart', value: '#ff0000' },
      { field: 'sliderColorMid', value: '#00ff88' },
    ])
    writes.length = 0
    // Partial/invalid drafts never reach the host and stay visible until blur.
    change(byProp(json, 'data-color-text', 'sliderColorMax')[0], '#12')
    expect(writes).toEqual([])
    let after = tree.toJSON() as Node
    expect(byProp(after, 'data-color-text', 'sliderColorMax')[0]?.props.value).toBe('#12')
    // Blur restores the stored value (empty = follow theme).
    act(() => { (byProp(after, 'data-color-text', 'sliderColorMax')[0]?.props['onBlur'] as () => void)() })
    after = tree.toJSON() as Node
    expect(byProp(after, 'data-color-text', 'sliderColorMax')[0]?.props.value).toBe('')
    // The follow-theme buttons clear each stop back to ''.
    for (const field of ['sliderColorStart', 'sliderColorMid', 'sliderColorMax']) {
      click(byProp(after, 'data-color-clear', field)[0])
    }
    expect(writes).toEqual([
      { field: 'sliderColorStart', value: '' },
      { field: 'sliderColorMid', value: '' },
      { field: 'sliderColorMax', value: '' },
    ])
    act(() => { tree.unmount() })
  })

  it('刻度三态/彩环开关/粒子形状/自定义字形逐一写值；回显当前选中态', () => {
    const { tree, writes, json } = renderCard({})
    for (const tick of SLIDER_TICKS) click(byProp(json, 'data-tick-option', tick)[0])
    expect(writes.slice(0, 3)).toEqual(SLIDER_TICKS.map((value) => ({ field: 'sliderTicks', value })))
    writes.length = 0
    click(byProp(json, 'data-model-ring-toggle')[0])
    expect(writes).toEqual([{ field: 'sliderModelRing', value: true }])
    writes.length = 0
    for (const shape of SLIDER_PARTICLE_SHAPES) click(byProp(json, 'data-particle-shape-option', shape)[0])
    expect(writes).toEqual(SLIDER_PARTICLE_SHAPES.map((value) => ({ field: 'sliderParticleShape', value })))
    writes.length = 0
    change(byProp(json, 'data-particle-symbol')[0], '  ★xyz')
    expect(writes).toEqual([{ field: 'sliderParticleSymbol', value: '★' }])
    writes.length = 0
    // Whitespace-only input writes nothing while typing; blur restores the default glyph.
    change(byProp(json, 'data-particle-symbol')[0], '   ')
    expect(writes).toEqual([])
    const after = tree.toJSON() as Node
    act(() => { (byProp(after, 'data-particle-symbol')[0]?.props['onBlur'] as () => void)() })
    expect(writes).toEqual([{ field: 'sliderParticleSymbol', value: '✦' }])
    act(() => { tree.unmount() })

    const on = renderCard({ sliderTicks: 'same', sliderModelRing: true, sliderParticleShape: 'custom', sliderParticleSymbol: '★', sliderColorStart: '#aabbcc' })
    expect(byProp(on.json, 'data-tick-option', 'same')[0]?.props['aria-checked']).toBe(true)
    expect(byProp(on.json, 'data-model-ring-toggle')[0]?.props['aria-checked']).toBe(true)
    expect(byProp(on.json, 'data-particle-shape-option', 'custom')[0]?.props['aria-checked']).toBe(true)
    expect(byProp(on.json, 'data-particle-symbol')[0]?.props.value).toBe('★')
    expect(byProp(on.json, 'data-color-text', 'sliderColorStart')[0]?.props.value).toBe('#aabbcc')
    expect(byProp(on.json, 'data-color-picker', 'sliderColorStart')[0]?.props.value).toBe('#aabbcc')
    click(byProp(on.json, 'data-model-ring-toggle')[0])
    click(byProp(on.json, 'data-tick-option', 'same')[0])
    expect(on.writes).toEqual([{ field: 'sliderModelRing', value: false }, { field: 'sliderTicks', value: 'same' }])
    act(() => { on.tree.unmount() })
  })

  it('恢复配色默认只写回七个新字段的 DEFAULT_PALETTE 默认值，不触碰三轴；整个外观默认写回十字段', () => {
    const { tree, writes, json } = renderCard({
      sliderTheme: 'harness', sliderEffect: 'aurora', sliderThumb: 'claude',
      sliderColorStart: '#112233', sliderColorMid: '#445566', sliderColorMax: '#778899',
      sliderTicks: 'same', sliderModelRing: true, sliderParticleShape: 'custom', sliderParticleSymbol: '★',
    })
    click(byProp(json, 'data-palette-reset')[0])
    expect(writes).toEqual(PALETTE_RESET_FIELDS.map((field) => ({ field, value: DEFAULT_PALETTE[field] })))
    expect(writes.map((w) => w.value)).toEqual(['', '', '', 'lit', false, 'circle', '✦'])
    expect(writes.map((w) => w.field)).not.toContain('sliderTheme')
    act(() => { tree.unmount() })
  })

  it('readonly 禁用全部配色控件，强行触发事件不写值', () => {
    const { tree, writes, json } = renderCard({
      sliderTicks: 'same', sliderModelRing: true, sliderParticleShape: 'custom', sliderParticleSymbol: '★', sliderColorStart: '#112233',
    }, { readonly: true })
    const controls = findAll(json, (n) => [
      'data-color-picker', 'data-color-text', 'data-color-clear', 'data-tick-option',
      'data-model-ring-toggle', 'data-particle-shape-option', 'data-particle-symbol', 'data-palette-reset',
    ].some((prop) => n.props[prop] !== undefined))
    expect(controls).toHaveLength(3 * 3 + SLIDER_TICKS.length + 1 + SLIDER_PARTICLE_SHAPES.length + 1 + 1)
    expect(controls.every((c) => c.props['disabled'] === true)).toBe(true)
    for (const c of controls) {
      if (typeof c.props['onClick'] === 'function') click(c)
      if (typeof c.props['onChange'] === 'function') change(c, '#ffffff')
      if (typeof c.props['onBlur'] === 'function') act(() => { (c.props['onBlur'] as () => void)() })
    }
    expect(writes).toEqual([])
    act(() => { tree.unmount() })
  })

  it('预览舞台接收完整外观：自定义三段色/刻度/形状渲染为 data-* 与内联 --dsh-tl-color-*，拖动仍不写宿主', () => {
    const { tree, writes, json } = renderCard({
      sliderTheme: 'radiation', sliderEffect: 'stardust', sliderThumb: 'auto',
      sliderColorStart: '#FF0000', sliderColorMid: '#00FF00', sliderColorMax: '#0000FF',
      sliderTicks: 'hidden', sliderParticleShape: 'diamond', sliderParticleSymbol: '★',
    })
    const slider = findAll(json, (n) => n.props.role === 'slider')[0]
    expect(slider?.props['data-palette']).toBe('custom')
    expect(slider?.props['data-ticks']).toBe('hidden')
    expect(slider?.props['data-particle-shape']).toBe('diamond')
    const style = slider?.props.style as Record<string, string>
    expect(style['--dsh-tl-color-start']).toBe('#ff0000')
    expect(style['--dsh-tl-color-mid']).toBe('#00ff00')
    expect(style['--dsh-tl-color-max']).toBe('#0000ff')
    expect(style['--dsh-tl-color-current']).toMatch(/^#[0-9a-f]{6}$/)
    // Defaults keep the theme palette path.
    const stock = renderCard({})
    expect(findAll(stock.json, (n) => n.props.role === 'slider')[0]?.props['data-palette']).toBe('theme')
    expect(findAll(stock.json, (n) => n.props.role === 'slider')[0]?.props['data-ticks']).toBe('lit')
    expect(findAll(stock.json, (n) => n.props.role === 'slider')[0]?.props['data-particle-shape']).toBe('circle')
    const preview = tree.root.findByType(EffortSlider)
    act(() => { (preview.props['onCommit'] as (id: string) => void)('max') })
    expect(writes).toEqual([])
    act(() => { stock.tree.unmount() })
    act(() => { tree.unmount() })
  })
})


describe('SliderAppearanceDrawer 接线：配色与刻度（RS-16）', () => {
  function renderSettings(value: Record<string, unknown>) {
    const writes: Write[] = []
    const tlSnap = { status: 'ready', value, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const tlScope = {
      getSnapshot: () => tlSnap,
      subscribe: () => () => {},
      set: (field: string, v: unknown) => { writes.push({ field, value: v }); return Promise.resolve(true) },
      unset: () => Promise.resolve(true),
    }
    const piSnap = { status: 'ready', value: { mode: 'host', providers: {} }, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const piAiScope = {
      getSnapshot: () => piSnap,
      subscribe: () => () => {},
      set: () => Promise.resolve(true),
      unset: () => Promise.resolve(true),
    }
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderAppearanceDrawer as never, { t, scope: tlScope, piAiScope, initialOpen: true } as never)) })
    return { tree, writes }
  }
  const byProp = (root: unknown, prop: string, value?: unknown) =>
    findAll(root, (n) => n.props[prop] !== undefined && (value === undefined || n.props[prop] === value))

  it('刻度/彩环/形状/颜色文本经 writeTl 写入 scope，乐观更新后预览即时切换且不写三轴', () => {
    const { tree, writes } = renderSettings({ takeoverUi: true, sliderTheme: 'radiation', sliderTicks: 'lit', sliderModelRing: false, sliderParticleShape: 'circle' })
    let json = tree.toJSON() as Node
    act(() => { (byProp(json, 'data-tick-option', 'same')[0]?.props['onClick'] as () => void)() })
    expect(writes).toContainEqual({ field: 'sliderTicks', value: 'same' })
    json = tree.toJSON() as Node
    expect(byProp(json, 'data-tick-option', 'same')[0]?.props['aria-checked']).toBe(true)
    expect(byProp(json, 'role', 'slider')[0]?.props['data-ticks']).toBe('same')

    act(() => { (byProp(json, 'data-model-ring-toggle')[0]?.props['onClick'] as () => void)() })
    expect(writes).toContainEqual({ field: 'sliderModelRing', value: true })
    json = tree.toJSON() as Node
    expect(byProp(json, 'data-model-ring-toggle')[0]?.props['aria-checked']).toBe(true)

    act(() => { (byProp(json, 'data-particle-shape-option', 'diamond')[0]?.props['onClick'] as () => void)() })
    expect(writes).toContainEqual({ field: 'sliderParticleShape', value: 'diamond' })
    json = tree.toJSON() as Node
    expect(byProp(json, 'role', 'slider')[0]?.props['data-particle-shape']).toBe('diamond')

    act(() => { (byProp(json, 'data-color-text', 'sliderColorStart')[0]?.props['onChange'] as (e: unknown) => void)({ target: { value: '#123456' } }) })
    expect(writes).toContainEqual({ field: 'sliderColorStart', value: '#123456' })
    json = tree.toJSON() as Node
    const slider = byProp(json, 'role', 'slider')[0]
    expect(slider?.props['data-palette']).toBe('custom')
    expect((slider?.props.style as Record<string, string>)['--dsh-tl-color-start']).toBe('#123456')
    expect(writes.map((w) => w.field).filter((f) => ['sliderTheme', 'sliderEffect', 'sliderThumb'].includes(f))).toEqual([])
    act(() => { tree.unmount() })
  })
})


describe('SliderAppearanceCard: 批量重置走 writeMany（串行宿主写入）', () => {
  it('提供 writeMany 时恢复配色默认一次提交 7 字段、恢复默认一次提交 10 字段，不再逐字段调用 write', () => {
    const batches: { field: string; value: unknown }[][] = []
    const writes: Write[] = []
    let tree = freshTree()
    act(() => {
      tree = makeTree(createElement(SliderAppearanceCard, {
        value: { sliderTicks: 'same', sliderModelRing: true, sliderParticleShape: 'custom', sliderParticleSymbol: '★', sliderColorStart: '#123456' },
        write: (field: SliderAppearanceField, value: unknown) => { writes.push({ field, value }) },
        writeMany: (entries: readonly { field: string; value: unknown }[]) => { batches.push(entries.map((e) => ({ field: e.field, value: e.value }))) },
        readonly: false,
        t,
      }))
    })
    const json = tree.toJSON()
    const click = (el: Node | undefined) => { act(() => { (el?.props['onClick'] as () => void)() }) }
    click(findAll(json, (n) => n.props['data-palette-reset'] !== undefined)[0])
    click(findAll(json, (n) => n.props['data-appearance-reset'] !== undefined)[0])
    expect(writes).toEqual([])
    expect(batches).toHaveLength(2)
    expect(batches[0]).toEqual(PALETTE_RESET_FIELDS.map((field) => ({ field, value: DEFAULT_PALETTE[field] })))
    expect(batches[1]).toEqual(APPEARANCE_RESET_FIELDS.map((field) => ({ field, value: DEFAULT_APPEARANCE[field as keyof typeof DEFAULT_APPEARANCE] })))
    expect(batches[1]?.map((e) => e.field)).toEqual(['sliderTheme', 'sliderEffect', 'sliderThumb', 'sliderColorStart', 'sliderColorMid', 'sliderColorMax', 'sliderTicks', 'sliderModelRing', 'sliderParticleShape', 'sliderParticleSymbol', 'sliderNeonContent'])
    act(() => { tree.unmount() })
  })
})

describe('SliderAppearanceDrawer 接线：恢复默认串行写宿主', () => {
  it('恢复默认只先发第一个字段，随微任务逐个串行落定十字段；乐观预览立即复位', async () => {
    const calls: Write[] = []
    const tlValue = { takeoverUi: true, sliderTheme: 'neon', sliderEffect: 'aurora', sliderThumb: 'claude', sliderTicks: 'hidden', sliderModelRing: true, sliderParticleShape: 'custom', sliderParticleSymbol: '★', sliderColorStart: '#123456' }
    const tlSnap = { status: 'ready', value: tlValue, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const tlScope = {
      getSnapshot: () => tlSnap,
      subscribe: () => () => {},
      set: (field: string, value: unknown) => { calls.push({ field, value }); return Promise.resolve(true) },
      unset: () => Promise.resolve(true),
    }
    const piSnap = { status: 'ready', value: { mode: 'host', providers: {} }, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const piAiScope = { getSnapshot: () => piSnap, subscribe: () => () => {}, set: () => Promise.resolve(true), unset: () => Promise.resolve(true) }
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderAppearanceDrawer as never, { t, scope: tlScope, piAiScope, initialOpen: true } as never)) })
    const reset = findAll(tree.toJSON(), (n) => n.props['data-appearance-reset'] !== undefined)[0]
    act(() => { (reset?.props['onClick'] as () => void)() })
    // Optimistic overlay shows the reset look immediately; only the first host write has been issued.
    const preview = findAll(tree.toJSON(), (n) => n.props.role === 'slider')[0]
    expect(preview?.props['data-theme']).toBe('radiation')
    expect(preview?.props['data-ticks']).toBe('lit')
    expect(preview?.props['data-particle-shape']).toBe('circle')
    expect(calls).toEqual([{ field: 'sliderTheme', value: 'radiation' }])
    for (let k = 0; k < APPEARANCE_RESET_FIELDS.length * 8; k += 1) await Promise.resolve()
    expect(calls.map((c) => c.field)).toEqual([...APPEARANCE_RESET_FIELDS])
    expect(calls.map((c) => c.value)).toEqual(['radiation', 'none', 'auto', '', '', '', 'lit', false, 'circle', '✦', 'bubbles'])
    act(() => { tree.unmount() })
  })
})

describe('SliderAppearanceDrawer: 独立可折叠抽屉', () => {
  function makeScope(value: Record<string, unknown> = {}) {
    const writes: Write[] = []
    const snap = { status: 'ready', value, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const scope = {
      getSnapshot: () => snap,
      subscribe: () => () => {},
      set: (field: string, v: unknown) => { writes.push({ field, value: v }); return Promise.resolve(true) },
      unset: () => Promise.resolve(true),
    }
    return { scope, writes }
  }
  const toggleOf = (root: unknown) => findAll(root, (n) => n.props['data-appearance-drawer-toggle'] !== undefined)[0]
  const cardsOf = (root: unknown) => findAll(root, (n) => n.props['data-appearance-card'] === 'slider')

  it('默认收起：aria-expanded=false 无外观卡；点击标题展开后嵌入卡片（无重复标题/分隔线），再点收起', () => {
    const { scope } = makeScope({ sliderTheme: 'neon' })
    let tree = freshTree()
    act(() => { tree = makeTree(createElement(SliderAppearanceDrawer as never, { t, scope } as never)) })
    let json = tree.toJSON() as Node
    expect(findAll(json, (n) => n.props['data-appearance-drawer'] !== undefined)).toHaveLength(1)
    expect(toggleOf(json)?.props['aria-expanded']).toBe(false)
    expect(cardsOf(json)).toHaveLength(0)
    act(() => { (toggleOf(json)?.props['onClick'] as () => void)() })
    json = tree.toJSON() as Node
    expect(toggleOf(json)?.props['aria-expanded']).toBe(true)
    expect(cardsOf(json)).toHaveLength(1)
    expect(cardsOf(json)[0]?.props.style).toMatchObject({ marginTop: 0, paddingTop: 0, borderTop: 'none' })
    expect(findAll(json, (n) => n.props.role === 'slider')[0]?.props['data-theme']).toBe('neon')
    act(() => { (toggleOf(json)?.props['onClick'] as () => void)() })
    json = tree.toJSON() as Node
    expect(toggleOf(json)?.props['aria-expanded']).toBe(false)
    expect(cardsOf(json)).toHaveLength(0)
    act(() => { tree.unmount() })
  })

  it('主卡不再内嵌外观控件；FamilySettingsSection 把外观抽屉作为同级卡片渲染', () => {
    const { scope } = makeScope({ takeoverUi: true, sliderTheme: 'radiation' })
    const piSnap = { status: 'ready', value: { mode: 'host', providers: {} }, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }
    const piAiScope = { getSnapshot: () => piSnap, subscribe: () => () => {}, set: () => Promise.resolve(true), unset: () => Promise.resolve(true) }
    let mainTree = freshTree()
    act(() => { mainTree = makeTree(createElement(ThinkingLevelsCard as never, { t, scope, piAiScope } as never)) })
    const mainJson = mainTree.toJSON() as Node
    expect(cardsOf(mainJson)).toHaveLength(0)
    expect(findAll(mainJson, (n) => n.props['data-appearance-drawer'] !== undefined)).toHaveLength(0)
    act(() => { mainTree.unmount() })

    let familyTree = freshTree()
    act(() => { familyTree = makeTree(createElement(FamilySettingsSection as never, { t, scope, piAiScope } as never)) })
    const familyJson = familyTree.toJSON() as Node
    expect(findAll(familyJson, (n) => n.props['data-appearance-drawer'] !== undefined)).toHaveLength(1)
    expect(cardsOf(familyJson)).toHaveLength(0)
    const toggle = findAll(familyJson, (n) => n.props['data-appearance-drawer-toggle'] !== undefined)
    expect(toggle).toHaveLength(1)
    expect(toggle[0]?.props['aria-expanded']).toBe(false)
    act(() => { (toggle[0]?.props['onClick'] as () => void)() })
    const opened = familyTree.toJSON() as Node
    expect(cardsOf(opened)).toHaveLength(1)
    expect(cardsOf(opened)[0]?.props.style).toMatchObject({ marginTop: 0, paddingTop: 0, borderTop: 'none' })
    act(() => { familyTree.unmount() })
  })
})

describe('SliderAppearanceCard: 霓虹胶囊内容单选', () => {
  const options = (json: unknown) => findAll(json, (n) => n.props['data-content-fx-option'] !== undefined)
  const click = (el: Node | undefined) => { act(() => { (el?.props['onClick'] as () => void)() }) }

  it('仅 neon 主题显示气泡/星星/流动白点/无 四枚单选；默认气泡选中，预览根节点带 data-content-fx', () => {
    const rad = renderCard({ sliderTheme: 'radiation' })
    expect(options(rad.json)).toHaveLength(0)
    expect(findAll(rad.json, (n) => n.props['data-appearance-content-fx'] !== undefined)).toHaveLength(0)
    act(() => { rad.tree.unmount() })
    const { tree, json } = renderCard({ sliderTheme: 'neon' })
    const opts = options(json)
    expect(opts.map((o) => o.props['data-content-fx-option'])).toEqual([...SLIDER_NEON_CONTENTS])
    expect(opts.every((o) => o.props['role'] === 'radio')).toBe(true)
    expect(opts.map((o) => o.props['aria-checked'])).toEqual([true, false, false, false])
    expect(opts.map((o) => o.children?.[0])).toEqual(['appearance.contentFx.bubbles', 'appearance.contentFx.stars', 'appearance.contentFx.dots', 'appearance.contentFx.none'])
    expect(opts.every((o) => o.props['disabled'] === false)).toBe(true)
    expect(findAll(json, (n) => n.props.role === 'slider')[0]?.props['data-content-fx']).toBe('bubbles')
    const group = findAll(json, (n) => n.props['data-appearance-content-fx'] !== undefined)[0]
    const radioGroup = findAll(group, (n) => n.props.role === 'radiogroup')
    expect(radioGroup).toHaveLength(1)
    act(() => { tree.unmount() })
  })

  it('点选即写单个 sliderNeonContent 标量（气泡/星星/白点/无），重选已选项仍写当前值而非取消', () => {
    const initial = renderCard({ sliderTheme: 'neon' })
    click(options(initial.json).find((o) => o.props['data-content-fx-option'] === 'stars'))
    expect(initial.writes).toEqual([{ field: 'sliderNeonContent', value: 'stars' }])
    act(() => { initial.tree.unmount() })
    // 默认即气泡：再点气泡仍写 'bubbles'（单选，不会清空成 none）
    const stay = renderCard({ sliderTheme: 'neon' })
    click(options(stay.json).find((o) => o.props['data-content-fx-option'] === 'bubbles'))
    expect(stay.writes).toEqual([{ field: 'sliderNeonContent', value: 'bubbles' }])
    act(() => { stay.tree.unmount() })
    for (const id of SLIDER_NEON_CONTENTS) {
      const card = renderCard({ sliderTheme: 'neon', sliderNeonContent: id })
      expect(options(card.json).map((o) => o.props['aria-checked'])).toEqual(SLIDER_NEON_CONTENTS.map((entry) => entry === id))
      expect(findAll(card.json, (n) => n.props.role === 'slider')[0]?.props['data-content-fx']).toBe(id)
      click(options(card.json).find((o) => o.props['data-content-fx-option'] === 'dots'))
      expect(card.writes).toEqual([{ field: 'sliderNeonContent', value: 'dots' }])
      act(() => { card.tree.unmount() })
    }
  })

  it('旧 sliderContentFx 数组快照迁移为单选显示：默认 bubbles、[] → none', () => {
    const legacy = renderCard({ sliderTheme: 'neon', sliderContentFx: ['stars', 'dots'] })
    expect(options(legacy.json).map((o) => o.props['aria-checked'])).toEqual([false, true, false, false])
    expect(findAll(legacy.json, (n) => n.props.role === 'slider')[0]?.props['data-content-fx']).toBe('stars')
    act(() => { legacy.tree.unmount() })
    const empty = renderCard({ sliderTheme: 'neon', sliderContentFx: [] })
    expect(options(empty.json).map((o) => o.props['aria-checked'])).toEqual([false, false, false, true])
    expect(findAll(empty.json, (n) => n.props.role === 'slider')[0]?.props['data-content-fx']).toBe('none')
    act(() => { empty.tree.unmount() })
  })

  it('readonly 禁用四枚内容选项，强行触发也不写值', () => {
    const { tree, writes, json } = renderCard({ sliderTheme: 'neon', sliderNeonContent: 'bubbles' }, { readonly: true })
    const opts = options(json)
    expect(opts).toHaveLength(4)
    expect(opts.every((o) => o.props['disabled'] === true)).toBe(true)
    for (const o of opts) click(o)
    expect(writes).toEqual([])
    act(() => { tree.unmount() })
  })

  it('默认滑块标题与提示：未单独设置的模型用此默认值，逐模型在模型面板设置', () => {
    const { tree, json } = renderCard({})
    const group = findAll(json, (n) => n.props['data-appearance-thumbs'] !== undefined)[0]
    expect(group?.props.role).toBe('radiogroup')
    const texts: string[] = []
    walk(json, (n) => { if (typeof n.children?.[0] === 'string') texts.push(n.children[0] as string) })
    expect(texts).toContain('appearance.thumbs')
    expect(texts).toContain('appearance.thumbs.hint')
    act(() => { tree.unmount() })
  })
})
