/**
 * RS-10: the 「滑条外观」 settings group — live preview stage, four theme
 * radio cards, replay/reset, and the settings-card wiring (optimistic write +
 * readonly). The preview is local-only: committing on it never calls write.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { ThinkingLevelsCard } from '../src/client/card.tsx'
import { SliderAppearanceCard } from '../src/client/appearance-card.tsx'
import type { SliderAppearanceField } from '../src/client/appearance-card.tsx'
import { SliderPreview, PREVIEW_STOPS } from '../src/client/preview.tsx'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { DEFAULT_APPEARANCE, SLIDER_EFFECTS, SLIDER_THEMES, SLIDER_THUMBS } from '../src/slider-appearance.ts'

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
    expect(findAll(json, (n) => n.props['role'] === 'radiogroup')).toHaveLength(3)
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

  it('恢复默认写回 DEFAULT_APPEARANCE 三值（radiation/none/auto）', () => {
    const { tree, writes, json } = renderCard({ sliderTheme: 'neon', sliderEffect: 'nova', sliderThumb: 'claude' })
    const reset = findAll(json, (n) => n.props['data-appearance-reset'] !== undefined)[0]
    expect(reset?.props['disabled']).toBe(false)
    act(() => { (reset?.props['onClick'] as () => void)() })
    expect(writes).toEqual([
      { field: 'sliderTheme', value: DEFAULT_APPEARANCE.sliderTheme },
      { field: 'sliderEffect', value: DEFAULT_APPEARANCE.sliderEffect },
      { field: 'sliderThumb', value: DEFAULT_APPEARANCE.sliderThumb },
    ])
    expect(writes.map((w) => w.value)).toEqual(['radiation', 'none', 'auto'])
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

describe('ThinkingLevelsCard 接线：特效与滑块选择器', () => {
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
    act(() => { tree = makeTree(createElement(ThinkingLevelsCard as never, { t, scope: tlScope, piAiScope } as never)) })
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

describe('ThinkingLevelsCard 接线：滑条外观组', () => {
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
      tree = makeTree(createElement(ThinkingLevelsCard as never, { t, scope: tlScope, piAiScope } as never))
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
    act(() => { tree = makeTree(createElement(ThinkingLevelsCard as never, { t, scope: tlScope, piAiScope } as never)) })
    const json = tree.toJSON() as Node
    const radios = findAll(json, (n) => n.props.role === 'radio')
    expect(radios.length).toBeGreaterThanOrEqual(4)
    expect(radios.every((r) => r.props['disabled'] === true)).toBe(true)
    act(() => { tree.unmount() })
  })
})