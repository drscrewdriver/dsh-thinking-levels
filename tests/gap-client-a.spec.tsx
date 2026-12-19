/**
 * TDD gap 补测 A（V014）——四个未被任何测试引用的 client 面：
 *  - compaction-policy-ui：能力闸门（无模型级压缩配置的宿主整段不渲染）
 *  - context-ring：压力配色 / token 缩写的纯函数
 *  - effort-slider：空档位不渲染 + 每档一个标签、mascot 开关切换拇指
 *  - guide-steps：步骤表的形状（zh/en 各 3 步，标题正文非空）
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { CompactionPolicySection } from '../src/client/compaction-policy-ui.tsx'
import { formatTokens, pressureColor } from '../src/client/context-ring.tsx'
import EffortSliderDefault, { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { THINKING_GUIDE_STEPS } from '../src/client/guide-steps.ts'
import type { SettingsScope } from '../src/client/scope-face.ts'
import { at, TRACK_H } from '../src/client/effort-slider/geometry.ts'
import { RADIATION_THEME } from '../src/client/effort-slider/themes/radiation.tsx'
import { THEMES } from '../src/client/effort-slider/themes/index.ts'

/**
 * getSnapshot 必须返回同一个引用：React 的 useSyncExternalStore 每次拿到新对象
 * 都认为 store 变了，会无限重渲染（本文件第一版就在这上面挂死）。
 */
function stubScope(status: 'loading' | 'ready' | 'unavailable', value?: unknown): SettingsScope<unknown> {
  const snapshot = { status, value, revision: 1, writable: true, base: undefined, user: undefined, mode: 'host' } as const
  return {
    getSnapshot: () => snapshot,
    subscribe: () => () => {},
    set: async () => true,
    unset: async () => true,
  }
}

const t = (key: string): string => key

// Node environment: a non-empty slider injects its theme stylesheet; a tiny
// document stub records the injected <style> without jsdom.
const headChildren: { tag: string; id: string; textContent: string }[] = []
;(globalThis as { document?: unknown }).document = {
  documentElement: { lang: 'en' },
  getElementById: (id: string) => headChildren.find((el) => el.id === id) ?? null,
  createElement: (tag: string) => ({ tag, id: '', textContent: '' }),
  head: { appendChild: (el: { tag: string; id: string; textContent: string }) => { headChildren.push(el) } },
}

describe('compaction-policy-ui: 能力闸门', () => {
  it('宿主没有 compactionScope 时整段不渲染', () => {
    let tree: ReturnType<typeof create> | undefined
    act(() => {
      tree = create(createElement(CompactionPolicySection, { piAiScope: stubScope('ready', {}), t, readonly: true }))
    })
    expect(tree?.toJSON()).toBeNull()
  })

  it('compaction 配置未就绪（status=loading）时同样不渲染，而不是半接线', () => {
    let tree: ReturnType<typeof create> | undefined
    act(() => {
      tree = create(createElement(CompactionPolicySection, {
        compactionScope: stubScope('loading'),
        piAiScope: stubScope('ready', {}),
        t,
        readonly: true,
      }))
    })
    expect(tree?.toJSON()).toBeNull()
  })
})

describe('context-ring: 压力配色与 token 缩写', () => {
  it('85% 起红、70% 起琥珀、以下走主题色', () => {
    expect(pressureColor(85)).toBe('#f43f5e')
    expect(pressureColor(70)).toBe('#f59e0b')
    expect(pressureColor(69)).toContain('label-secondary')
  })

  it('token 数按 k / M 缩写，千位以下原样', () => {
    expect(formatTokens(999)).toBe('999')
    expect(formatTokens(1234)).toBe('1.2k')
    expect(formatTokens(1_000_000)).toBe('1M')
    expect(formatTokens(1_500_000)).toBe('1.5M')
  })
})

describe('effort-slider: 档位标签与拇指', () => {
  it('空档位表整段不渲染（没有可停靠的档位就不该出现半截滑轨）', () => {
    let tree: ReturnType<typeof create> | undefined
    act(() => {
      tree = create(createElement(EffortSlider, {
        stops: [], value: undefined, thumb: { kind: 'block' }, disabled: false, onCommit: () => {}, t,
      }))
    })
    expect(tree?.toJSON()).toBeNull()
    expect(EffortSliderDefault).toBe(EffortSlider)
  })

  it('radiation 主题：轨道几何、主题注册表与轨道 DOM（canvas/flare/fill）不变', () => {
    expect(at(0, 14)).toBe('calc(14px + 0 * (100% - 28px))')
    expect(at(0.5, 18)).toBe('calc(18px + 0.5 * (100% - 36px))')
    expect(TRACK_H).toBe(24)
    expect(RADIATION_THEME.id).toBe('radiation')
    expect(RADIATION_THEME.animate).toBe(true)
    expect(typeof RADIATION_THEME.draw).toBe('function')
    expect(THEMES.radiation.Track).toBe(RADIATION_THEME.Track)

    let tree: ReturnType<typeof create> | undefined
    act(() => {
      tree = create(createElement(EffortSlider, {
        stops: [{ id: 'auto', name: 'Auto' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }],
        value: 'auto', thumb: { kind: 'runner', id: 'deepseek' }, disabled: false, onCommit: () => {}, t,
      }))
    })
    const json = tree?.toJSON() as { props: Record<string, unknown>; children: unknown[] }
    expect(json.props.role).toBe('slider')
    expect(json.props['data-theme']).toBe('radiation')
    expect(json.props['data-thumb']).toBe('deepseek')
    expect(json.props['data-top']).toBe('0')
    expect(json.props['aria-valuenow']).toBe(0)
    expect(json.props['aria-valuetext']).toBe('Auto')
    const dump = JSON.stringify(json)
    expect(dump).toContain('dsh-tl-track')
    expect(dump).toContain('dsh-tl-canvas')
    expect(dump).toContain('dsh-tl-flare')
    expect(dump).toContain('dsh-tl-fill')
    expect(dump).toContain('dsh-tl-girl')
    const style = headChildren.find((el) => el.id === 'dsh-thinking-levels-effort-slider')
    expect(style?.tag).toBe('style')
    expect(style?.textContent).toContain('.dsh-tl-track')
  })
})

describe('guide-steps: 步骤表形状', () => {
  it('zh / en 各 3 步，标题与正文都不为空', () => {
    expect(Object.keys(THINKING_GUIDE_STEPS).sort()).toEqual(['en', 'zh'])
    for (const steps of Object.values(THINKING_GUIDE_STEPS)) {
      expect(steps).toHaveLength(3)
      for (const step of steps ?? []) {
        expect(step.title.length).toBeGreaterThan(0)
        expect(step.body.length).toBeGreaterThan(0)
      }
    }
  })
})
