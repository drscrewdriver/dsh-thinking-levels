/**
 * Per-model thumb picker: option order/current value, callback contract (`auto`
 * → null, runner/block → id), the DeepSeek-only two-state whale switch, and
 * the disabled gate.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { ModelThumbPicker } from '../src/client/model-thumb-picker.tsx'
import { DEEPSEEK_THUMB_STATES, RUNNER_IDS, type SliderThumbId } from '../src/slider-appearance.ts'
import type { ThumbSpec } from '../src/client/effort-slider/thumbs.ts'

const t = (key: string): string => key

interface Node { props: Record<string, unknown>; children: (Node | string)[] | null; type: string }

function render(props: Partial<Parameters<typeof ModelThumbPicker>[0]> = {}) {
  const picks: (SliderThumbId | null)[] = []
  const merged = {
    effectiveThumb: { kind: 'runner', id: 'deepseek' } as ThumbSpec,
    override: undefined,
    isDeepseek: true,
    disabled: false,
    onPick: (thumb: SliderThumbId | null) => { picks.push(thumb) },
    t,
    ...props,
  }
  let tree: ReturnType<typeof create> | undefined
  act(() => { tree = create(createElement(ModelThumbPicker, merged)) })
  const json = tree?.toJSON() as unknown as Node
  return { tree, json, picks }
}

function all(node: unknown, pred: (n: Node) => boolean, out: Node[] = []): Node[] {
  if (node === null || node === undefined || typeof node === 'string') return out
  if (Array.isArray(node)) { for (const child of node) all(child, pred, out); return out }
  const n = node as Node
  if (pred(n)) out.push(n)
  if (Array.isArray(n.children)) all(n.children, pred, out)
  return out
}

const selectOf = (node: unknown) => all(node, (n) => n.props['data-model-thumb-select'] !== undefined)[0]
const optionsOf = (node: unknown) => all(node, (n) => n.type === 'option')
const whalesOf = (node: unknown) => all(node, (n) => n.props['data-whale-state'] !== undefined)

describe('ModelThumbPicker', () => {
  it('下拉选项顺序：auto（默认自动匹配）/ block / 10 个 runner；当前值取 override，缺省 auto', () => {
    const { tree, json } = render()
    const select = selectOf(json)
    expect(select?.props.value).toBe('auto')
    expect(select?.props.disabled).toBe(false)
    expect(select?.props['aria-label']).toBe('model.thumb.label')
    const opts = optionsOf(json)
    expect(opts.map((o) => o.props.value)).toEqual(['auto', 'block', ...RUNNER_IDS])
    expect(opts.map((o) => o.children?.[0])).toEqual([
      'model.thumb.auto', 'appearance.thumb.block', ...RUNNER_IDS.map((id) => `appearance.thumb.${id}`),
    ])
    const label = all(json, (n) => n.children?.[0] === 'model.thumb.label')
    expect(label.length).toBeGreaterThan(0)
    act(() => { tree?.unmount() })
    const overridden = render({ override: 'deepseek-winter' })
    expect(selectOf(overridden.json)?.props.value).toBe('deepseek-winter')
    act(() => { overridden.tree?.unmount() })
  })

  it('select 变更回调：auto → null（清除覆盖），block / runner → 对应 id', () => {
    const { tree, json, picks } = render()
    const select = selectOf(json)
    const change = (value: string) => {
      act(() => { (select?.props.onChange as (e: { currentTarget: { value: string } }) => void)({ currentTarget: { value } }) })
    }
    change('glm')
    change('block')
    change('auto')
    expect(picks).toEqual(['glm', 'block', null])
    act(() => { tree?.unmount() })
  })

  it('DeepSeek 行提供原版/冬装两态：顺序固定、按下态由当前生效 thumb 决定、点击写对应覆盖值', () => {
    const both = render({ effectiveThumb: { kind: 'runner', id: 'deepseek' } })
    const whales = whalesOf(both.json)
    expect(whales.map((w) => w.props['data-whale-state'])).toEqual([...DEEPSEEK_THUMB_STATES])
    expect(whales.map((w) => w.props['aria-pressed'])).toEqual([true, false])
    expect(whales.map((w) => w.children?.[0])).toEqual(['appearance.thumb.deepseek', 'appearance.thumb.deepseek-winter'])
    act(() => { (whales[1]?.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
    expect(both.picks).toEqual(['deepseek-winter'])
    act(() => { both.tree?.unmount() })

    const winter = render({ override: 'deepseek-winter', effectiveThumb: { kind: 'runner', id: 'deepseek-winter' } })
    expect(whalesOf(winter.json).map((w) => w.props['aria-pressed'])).toEqual([false, true])
    act(() => { (whalesOf(winter.json)[0]?.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
    expect(winter.picks).toEqual(['deepseek'])
    act(() => { winter.tree?.unmount() })

    // Block fallback (override block) or another runner: neither whale state is pressed.
    const block = render({ effectiveThumb: { kind: 'block' }, override: 'block' })
    expect(whalesOf(block.json).map((w) => w.props['aria-pressed'])).toEqual([false, false])
    act(() => { block.tree?.unmount() })
  })

  it('非 DeepSeek 行（GLM / Kimi 等）不渲染两态按钮', () => {
    for (const id of ['glm', 'kimi', 'openai', 'glm-winter'] as const) {
      const effective: ThumbSpec = id === 'glm-winter' ? { kind: 'runner', id: 'glm' } : { kind: 'runner', id: id as 'glm' }
      const { tree, json } = render({ isDeepseek: false, effectiveThumb: effective })
      expect(whalesOf(json)).toHaveLength(0)
      expect(selectOf(json)).toBeDefined()
      act(() => { tree?.unmount() })
    }
  })

  it('disabled 时下拉与两态都禁用，强行触发回调也不执行', () => {
    const { tree, json, picks } = render({ disabled: true })
    const select = selectOf(json)
    expect(select?.props.disabled).toBe(true)
    const whales = whalesOf(json)
    expect(whales.every((w) => w.props.disabled === true)).toBe(true)
    act(() => {
      (select?.props.onChange as (e: { currentTarget: { value: string } }) => void)({ currentTarget: { value: 'glm' } })
      for (const w of whales) (w.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} })
    })
    expect(picks).toEqual([])
    act(() => { tree?.unmount() })
  })
})
