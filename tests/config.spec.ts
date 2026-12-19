import { describe, expect, it } from 'vitest'
import type { Volatile } from '@deepseek-ai/cosmokit'
import { Config, DEFAULT_CONFIG, LegacyConfig, installLegacySection, readVolatile } from '../src/index.ts'
import { DEFAULT_APPEARANCE, RUNNER_IDS, SLIDER_EFFECTS, SLIDER_THEMES, SLIDER_THUMBS } from '../src/slider-appearance.ts'

/** Partial configs ride the wire untrusted; type level only sees full ones. */
const asConfig = (patch: Record<string, unknown>) => patch as never

/** schemastery hands `.volatile()` fields back as live refs; present a parsed
 * field in `readVolatile`'s input shape (the union there drives the generic
 * inference — a bare `Volatile<T>` argument pins T to the ref type instead). */
const asField = <T>(v: unknown): T | Volatile<T> | undefined => v as T | Volatile<T> | undefined

describe('plugin config schema', () => {
  it('schema defaults stay in lockstep with DEFAULT_CONFIG (volatile fields read through refs)', () => {
    const parsed = Config(asConfig({}))
    expect(readVolatile(asField<boolean>(parsed.enabled), true)).toBe(DEFAULT_CONFIG.enabled)
    expect(readVolatile(asField<'auto'>(parsed.level), 'auto')).toBe(DEFAULT_CONFIG.level)
    expect(readVolatile(asField<boolean>(parsed.allowDowngrade), true)).toBe(DEFAULT_CONFIG.allowDowngrade)
    expect(readVolatile(asField<boolean>(parsed.allowUpgrade), false)).toBe(DEFAULT_CONFIG.allowUpgrade)
    expect(readVolatile(asField<boolean>(parsed.takeoverUi), false)).toBe(DEFAULT_CONFIG.takeoverUi)
    expect(DEFAULT_CONFIG.contextRing).toBe(true)
    expect(readVolatile(asField<boolean>(parsed.contextRing), true)).toBe(DEFAULT_CONFIG.contextRing)
    expect(readVolatile(asField<string>(parsed.sliderTheme), '')).toBe(DEFAULT_CONFIG.sliderTheme)
    expect(readVolatile(asField<string>(parsed.sliderEffect), '')).toBe(DEFAULT_CONFIG.sliderEffect)
    expect(readVolatile(asField<string>(parsed.sliderThumb), '')).toBe(DEFAULT_CONFIG.sliderThumb)
    expect(DEFAULT_CONFIG.sliderTheme).toBe('radiation')
    expect(DEFAULT_CONFIG.sliderEffect).toBe('none')
    expect(DEFAULT_CONFIG.sliderThumb).toBe('auto')
    expect(parsed.models).toEqual(DEFAULT_CONFIG.models)
  })

  it('hands the runtime-adjustable fields over as live volatile refs (0.1.7 protocol)', () => {
    const parsed = Config(asConfig({}))
    for (const field of ['enabled', 'level', 'allowDowngrade', 'allowUpgrade', 'takeoverUi', 'contextRing', 'sliderTheme', 'sliderEffect', 'sliderThumb'] as const) {
      const value: unknown = parsed[field]
      expect(typeof value, field).toBe('object')
      expect(typeof (value as { get?: unknown }).get, field).toBe('function')
    }
    // `models` is a configurer-level field, not runtime-adjustable: plain value.
    expect(parsed.models).toEqual({})
  })

  it('accepts the nine levels and the scheduler toggles at both surfaces', () => {
    const parsed = Config(asConfig({ enabled: false, level: 'medium', allowDowngrade: false, allowUpgrade: true, takeoverUi: true, contextRing: false }))
    expect(readVolatile(asField<boolean>(parsed.enabled), true)).toBe(false)
    expect(readVolatile(asField<'medium'>(parsed.level), 'auto')).toBe('medium')
    expect(readVolatile(asField<boolean>(parsed.allowDowngrade), true)).toBe(false)
    expect(readVolatile(asField<boolean>(parsed.allowUpgrade), false)).toBe(true)
    expect(readVolatile(asField<boolean>(parsed.takeoverUi), false)).toBe(true)
    expect(readVolatile(asField<boolean>(parsed.contextRing), true)).toBe(false)
    expect(parsed.models).toEqual({})
  })

  it('accepts configurer-confirmed model capability overrides with extended levels', () => {
    const parsed = Config(asConfig({
      level: 'auto',
      models: {
        'llm-pi-ai/Qwen3.6-35B-A3B': { vision: false, thinking: true, efforts: false },
        'llm-pi-ai/Qwen3.8-27B': { efforts: ['low', 'high'] },
        'llm-pi-ai/custom-gateway': { efforts: ['minimal', 'medium', 'xhigh', 'max'] },
      },
    }))
    expect(parsed.models).toEqual({
      'llm-pi-ai/Qwen3.6-35B-A3B': { vision: false, thinking: true, efforts: false },
      'llm-pi-ai/Qwen3.8-27B': { efforts: ['low', 'high'] },
      'llm-pi-ai/custom-gateway': { efforts: ['minimal', 'medium', 'xhigh', 'max'] },
    })
  })

  it('rejects out-of-band levels at the configuration surface', () => {
    expect(() => Config(asConfig({ level: 'ultra' }))).toThrow()
    expect(() => Config(asConfig({ level: 'reasoning' }))).toThrow()
  })

  it('accepts a declared contextWindow within bounds', () => {
    const parsed = Config(asConfig({ models: { 'llm-pi-ai/custom-gateway': { contextWindow: 1_000_000 } } }))
    expect(parsed.models['llm-pi-ai/custom-gateway']).toEqual({ contextWindow: 1_000_000 })
  })

  it('rejects out-of-band contextWindow values', () => {
    expect(() => Config(asConfig({ models: { 'p/m': { contextWindow: 2_000_000 } } }))).toThrow()
    expect(() => Config(asConfig({ models: { 'p/m': { contextWindow: 0 } } }))).toThrow()
    expect(() => Config(asConfig({ models: { 'p/m': { contextWindow: '128k' as unknown as number } } }))).toThrow()
  })

  it('keeps contextWindow absent when not declared', () => {
    const parsed = Config(asConfig({ models: { 'p/m': { vision: true } } }))
    expect(parsed.models['p/m']).toEqual({ vision: true })
  })
})


describe('slider appearance config axes (RS-2)', () => {
  it('默认值三轴：radiation / none / auto（Config 与 DEFAULT_CONFIG / DEFAULT_APPEARANCE 同源）', () => {
    expect(DEFAULT_APPEARANCE).toEqual({ sliderTheme: 'radiation', sliderEffect: 'none', sliderThumb: 'auto' })
    const parsed = Config(asConfig({}))
    expect(readVolatile(asField<string>(parsed.sliderTheme), '?')).toBe('radiation')
    expect(readVolatile(asField<string>(parsed.sliderEffect), '?')).toBe('none')
    expect(readVolatile(asField<string>(parsed.sliderThumb), '?')).toBe('auto')
  })

  it('在册取值经 Config 校验后读回原值（示例：neon / aurora / deepseek-winter）', () => {
    const parsed = Config(asConfig({
      sliderTheme: 'neon', sliderEffect: 'aurora', sliderThumb: 'deepseek-winter',
    }))
    expect(readVolatile(asField<string>(parsed.sliderTheme), '?')).toBe('neon')
    expect(readVolatile(asField<string>(parsed.sliderEffect), '?')).toBe('aurora')
    expect(readVolatile(asField<string>(parsed.sliderThumb), '?')).toBe('deepseek-winter')
  })

  it('三轴全部在册取值都能通过 Config 与 LegacyConfig', () => {
    for (const sliderTheme of SLIDER_THEMES) {
      for (const sliderEffect of SLIDER_EFFECTS) {
        for (const sliderThumb of SLIDER_THUMBS) {
          const patch = { sliderTheme, sliderEffect, sliderThumb }
          expect(() => Config(asConfig(patch)), JSON.stringify(patch)).not.toThrow()
          expect(() => LegacyConfig(asConfig(patch)), JSON.stringify(patch)).not.toThrow()
        }
      }
    }
    expect(RUNNER_IDS).toHaveLength(10)
  })

  it('LegacyConfig（≤0.1.6）同三字段但为普通值、非 volatile ref', () => {
    const parsed = LegacyConfig(asConfig({ sliderTheme: 'mosaic', sliderEffect: 'stardust', sliderThumb: 'qwen' }))
    for (const field of ['sliderTheme', 'sliderEffect', 'sliderThumb'] as const) {
      const value: unknown = parsed[field]
      expect(typeof value, field).toBe('string')
      expect(typeof (value as { get?: unknown }).get, field).toBe('undefined')
    }
    expect(parsed.sliderTheme).toBe('mosaic')
    expect(parsed.sliderEffect).toBe('stardust')
    expect(parsed.sliderThumb).toBe('qwen')
    const defaults = LegacyConfig(asConfig({}))
    expect(defaults.sliderTheme).toBe('radiation')
    expect(defaults.sliderEffect).toBe('none')
    expect(defaults.sliderThumb).toBe('auto')
  })

  it('非法值被 schema 拒绝（两代表单一致）', () => {
    expect(() => Config(asConfig({ sliderTheme: 'codex' }))).toThrow()
    expect(() => Config(asConfig({ sliderEffect: 'halo' }))).toThrow()
    expect(() => Config(asConfig({ sliderThumb: 'robot' }))).toThrow()
    expect(() => Config(asConfig({ sliderTheme: 1 }))).toThrow()
    expect(() => LegacyConfig(asConfig({ sliderTheme: 'codex' }))).toThrow()
    expect(() => LegacyConfig(asConfig({ sliderEffect: 'inferno' }))).toThrow()
    expect(() => LegacyConfig(asConfig({ sliderThumb: 'robot' }))).toThrow()
  })
})
describe('legacy settings install predicate (≤0.1.6 imperative face)', () => {
  /** Minimal ctx stub: captures inject deps, invokes the callback with the given scope object. */
  function stubCtx(settingsService: unknown): { ctx: unknown; registered: string[]; deps: string[][] } {
    const registered: string[] = []
    const deps: string[][] = []
    const ctx = {
      inject(d: string[], fn: (sctx: { settings: unknown; effect: (b: () => unknown) => void }) => void) {
        deps.push(d)
        fn({ settings: settingsService, effect: () => {} })
      },
    }
    return { ctx, registered, deps }
  }
  const registerReturn = { get: () => ({ level: 'auto' }), watch: () => {} }

  it('installs when `register` exists EVEN THOUGH describe rides the same service (0.1.2/0.1.5 shape)', () => {
    const { ctx, registered, deps } = stubCtx({
      register: (ns: string) => { registered.push(ns); return registerReturn },
      describe: () => ({}),
      installSection: () => {},
    })
    installLegacySection(ctx as never, DEFAULT_CONFIG, { setSource: () => {} })
    expect(deps).toEqual([['settings']])
    expect(registered).toEqual(['thinking-levels'])
  })

  it('installs on the bare imperative face (0.1.0/0.1.1 shape)', () => {
    const { ctx, registered } = stubCtx({
      register: (ns: string) => { registered.push(ns); return registerReturn },
    })
    installLegacySection(ctx as never, DEFAULT_CONFIG, { setSource: () => {} })
    expect(registered).toEqual(['thinking-levels'])
  })

  it('skips when the imperative face is absent (0.1.7+ declarative generation)', () => {
    const { ctx, registered } = stubCtx({ describe: () => ({}), update: () => {} })
    installLegacySection(ctx as never, DEFAULT_CONFIG, { setSource: () => {} })
    expect(registered).toEqual([])
  })

  it('skips when the settings service is missing entirely', () => {
    const { ctx, registered } = stubCtx(undefined)
    installLegacySection(ctx as never, DEFAULT_CONFIG, { setSource: () => {} })
    expect(registered).toEqual([])
  })
})
