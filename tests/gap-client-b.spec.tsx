/**
 * TDD gap 补测 B（V015）——另四个未被任何测试引用的 client 面：
 *  - guide：语言码归一化 / 外壳词表 / 步骤回退链
 *  - projection-value：投影面快照的两种形状（裸状态与原 { value } 包装）
 *  - scope-face：设置卡片消费的 scope 结构契约（纯类型面，用符合契约的替身钉住）
 *  - whale-mascot：跑步精灵条的资源指纹与帧几何
 */
import { describe, expect, it } from 'vitest'
import { GUIDE_COPY, GUIDE_LOCALES, guideLabels, guideSteps, normalizeGuideLocale } from '../src/client/guide.tsx'
import { projectionValueOf } from '../src/client/projection-value.ts'
import type { SettingsScope } from '../src/client/scope-face.ts'
import { WHALE_RUN_STRIP, WHALE_RUN_STRIP_SRC } from '../src/client/whale-mascot.ts'

describe('guide: 语言归一化与词表', () => {
  it('只认主标签，认不出落 null（由调用方回退 en）', () => {
    expect(normalizeGuideLocale('zh-CN')).toBe('zh')
    expect(normalizeGuideLocale('ru_RU')).toBe('ru')
    expect(normalizeGuideLocale('xx-YY')).toBeNull()
  })

  it('十语外壳词表齐全，且取词不回退成空白', () => {
    expect(Object.keys(GUIDE_COPY).sort()).toEqual([...GUIDE_LOCALES].sort())
    expect(guideLabels('ja').title).toBe('クイックスタート')
    expect(guideLabels('ja').stepOf(2, 3)).toContain('2')
  })

  it('步骤正文按 本语 → en → zh 回退，空表给空数组', () => {
    expect(guideSteps(undefined)).toEqual([])
    expect(guideSteps({ zh: [{ title: '中', body: '中体' }] })[0]?.title).toBe('中')
  })
})

describe('projection-value: 投影快照解包', () => {
  it('裸状态（含已知键）原样返回', () => {
    const state = { samples: [], userEffort: 'high' }
    expect(projectionValueOf(state)).toBe(state)
  })

  it('旧宿主 / 测试替身的 { value } 包装只拆一层', () => {
    const inner = { trace: [] }
    expect(projectionValueOf({ value: inner })).toBe(inner)
  })

  it('非对象与不可识别对象返回 undefined', () => {
    expect(projectionValueOf(null)).toBeUndefined()
    expect(projectionValueOf('high')).toBeUndefined()
    expect(projectionValueOf({ unrelated: 1 })).toBeUndefined()
  })
})

describe('scope-face: scope 结构契约', () => {
  it('getSnapshot 的形状被卡片按 status/value/revision/writable 消费', () => {
    let revision = 1
    let value = 'high'
    const listeners = new Set<() => void>()
    const scope: SettingsScope<string> = {
      getSnapshot: () => ({ status: 'ready', value, revision, writable: true, base: undefined, user: undefined, mode: 'host' }),
      subscribe: (listener) => {
        listeners.add(listener)
        return () => listeners.delete(listener)
      },
      set: async (field, next) => {
        value = String(next)
        revision += 1
        for (const listener of [...listeners]) listener()
        return field === 'effort'
      },
      unset: async () => true,
    }

    const before = scope.getSnapshot()
    expect(before.status).toBe('ready')
    expect(Object.keys(before).sort()).toEqual(['base', 'mode', 'revision', 'status', 'user', 'value', 'writable'])
    expect(before.value).toBe('high')
  })

  it('subscribe 返回退订函数，set 变更后 revision 前进', async () => {
    let revision = 1
    let value: string | undefined = 'high'
    const listeners = new Set<() => void>()
    const scope: SettingsScope<string> = {
      getSnapshot: () => ({ status: 'ready', value, revision, writable: true, base: undefined, user: undefined, mode: 'host' }),
      subscribe: (listener) => {
        listeners.add(listener)
        return () => listeners.delete(listener)
      },
      set: async (_field, next) => {
        value = String(next)
        revision += 1
        for (const listener of [...listeners]) listener()
        return value === 'max'
      },
      unset: async () => true,
    }

    let notified = 0
    const off = scope.subscribe(() => {
      notified += 1
    })
    expect(await scope.set('effort', 'max')).toBe(true)
    expect(notified).toBe(1)
    expect(scope.getSnapshot().revision).toBe(2)
    off()
    expect(await scope.set('effort', 'low')).toBe(false)
    expect(notified).toBe(1)
  })
})

describe('whale-mascot: 精灵条资源', () => {
  it('数据 URI 是内联 PNG，帧几何与 8 帧对齐', () => {
    expect(WHALE_RUN_STRIP_SRC.startsWith('data:image/png;base64,')).toBe(true)
    expect(WHALE_RUN_STRIP_SRC.length).toBeGreaterThan(1000)
    expect(WHALE_RUN_STRIP.frames).toBe(8)
    expect(WHALE_RUN_STRIP.frameW * WHALE_RUN_STRIP.frames).toBe(536)
    expect(WHALE_RUN_STRIP.frameH).toBe(92)
  })
})
