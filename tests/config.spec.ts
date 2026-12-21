import { describe, expect, it } from 'vitest'
import type { Volatile } from '@deepseek-ai/cosmokit'
import { Config, DEFAULT_CONFIG, LegacyConfig, installLegacySection, readVolatile } from '../src/index.ts'
import { DEFAULT_APPEARANCE, DEFAULT_NEON_CONTENT, DEFAULT_PALETTE, RUNNER_IDS, SLIDER_EFFECTS, SLIDER_NEON_CONTENTS, SLIDER_PARTICLE_SHAPES, SLIDER_THEMES, SLIDER_THUMBS, SLIDER_TICKS } from '../src/slider-appearance.ts'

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
    expect(DEFAULT_APPEARANCE).toEqual({ sliderTheme: 'radiation', sliderEffect: 'none', sliderThumb: 'auto', ...DEFAULT_PALETTE, sliderNeonContent: 'bubbles' })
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
describe('slider neon content + per-model thumb config fields', () => {
  it('sliderNeonContent: Config 为 volatile ref（无 schema 默认，运行时回落 bubbles），LegacyConfig 为普通值', () => {
    expect([...SLIDER_NEON_CONTENTS]).toEqual(['bubbles', 'stars', 'dots', 'none'])
    expect(DEFAULT_NEON_CONTENT).toBe('bubbles')
    expect(DEFAULT_CONFIG.sliderNeonContent).toBe('bubbles')
    const parsed = Config(asConfig({}))
    const field = parsed.sliderNeonContent
    expect(typeof field).toBe('object')
    expect(typeof (field as { get?: unknown }).get).toBe('function')
    // 缺失时 schema 不注入默认值（否则会盖住旧 sliderContentFx 的迁移）
    expect(readVolatile(field, undefined)).toBeUndefined()
    for (const value of SLIDER_NEON_CONTENTS) {
      expect(readVolatile(asField<string>(Config(asConfig({ sliderNeonContent: value })).sliderNeonContent), '?')).toBe(value)
      expect(LegacyConfig(asConfig({ sliderNeonContent: value })).sliderNeonContent).toBe(value)
    }
    for (const bad of ['plasma', ['bubbles'], 1, true]) {
      expect(() => Config(asConfig({ sliderNeonContent: bad })), 'config ' + JSON.stringify(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderNeonContent: bad })), 'legacy ' + JSON.stringify(bad)).toThrow()
    }
  })

  it('旧 sliderContentFx 数组仍被两代 schema 接受（仅迁移兼容，非 volatile、无默认）', () => {
    for (const value of [['bubbles'], ['stars'], ['dots'], ['stars', 'dots'], ['bubbles', 'stars', 'dots'], []]) {
      expect(Config(asConfig({ sliderContentFx: value })).sliderContentFx).toEqual(value)
      expect(LegacyConfig(asConfig({ sliderContentFx: value })).sliderContentFx).toEqual(value)
    }
    for (const bad of [['plasma'], ['bubbles', 'plasma'], 'bubbles', 1, true]) {
      expect(() => Config(asConfig({ sliderContentFx: bad })), 'config ' + JSON.stringify(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderContentFx: bad })), 'legacy ' + JSON.stringify(bad)).toThrow()
    }
    // 旧字段缺省时 schema 注入旧默认（bubbles+stars → 迁移为 bubbles）
    expect(Config(asConfig({})).sliderContentFx).toEqual(['bubbles', 'stars'])
    expect(LegacyConfig(asConfig({})).sliderContentFx).toEqual(['bubbles', 'stars'])
  })

  it('sliderThumbByModel: 默认 {}、Config 为 volatile ref、LegacyConfig 为普通 map，合法项读回', () => {
    expect(DEFAULT_CONFIG.sliderThumbByModel).toEqual({})
    const parsed = Config(asConfig({}))
    const field = parsed.sliderThumbByModel
    expect(typeof field).toBe('object')
    expect(typeof (field as { get?: unknown }).get).toBe('function')
    expect(readVolatile(asField<Record<string, string>>(field), {})).toEqual({})
    expect(LegacyConfig(asConfig({})).sliderThumbByModel).toEqual({})
    const map = {
      'deepseek-official/deepseek-v4': 'deepseek-winter',
      'zhipu/glm-4.6': 'glm',
      'moonshot/kimi-k2': 'kimi',
      'local/unknown': 'block',
      'local/auto': 'auto',
    }
    expect(readVolatile(asField<Record<string, string>>(Config(asConfig({ sliderThumbByModel: map })).sliderThumbByModel), {})).toEqual(map)
    expect(LegacyConfig(asConfig({ sliderThumbByModel: map })).sliderThumbByModel).toEqual(map)
    for (const bad of [{ 'p/m': 'robot' }, { 'p/m': 'auto', 'p/n': 'nope' }, ['glm'], 'glm', 1]) {
      expect(() => Config(asConfig({ sliderThumbByModel: bad })), 'config ' + JSON.stringify(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderThumbByModel: bad })), 'legacy ' + JSON.stringify(bad)).toThrow()
    }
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

describe('slider palette config fields (RS-13)', () => {
  const COLORS = ['sliderColorStart', 'sliderColorMid', 'sliderColorMax'] as const
  const PALETTE = {
    sliderColorStart: '#12D1A0',
    sliderColorMid: '#4A84FF',
    sliderColorMax: '#C04BFF',
    sliderTicks: 'hidden',
    sliderModelRing: true,
    sliderParticleShape: 'custom',
    sliderParticleSymbol: '✧',
  }

  it('7 字段默认与 DEFAULT_PALETTE / DEFAULT_CONFIG 同源：空色、lit、false、circle、✦', () => {
    expect(DEFAULT_PALETTE).toEqual({
      sliderColorStart: '',
      sliderColorMid: '',
      sliderColorMax: '',
      sliderTicks: 'lit',
      sliderModelRing: false,
      sliderParticleShape: 'circle',
      sliderParticleSymbol: '✦',
    })
    const parsed = Config(asConfig({}))
    for (const field of COLORS) {
      expect(readVolatile(asField<string>(parsed[field]), '?'), field).toBe('')
      expect(DEFAULT_CONFIG[field], field).toBe('')
    }
    expect(readVolatile(asField<string>(parsed.sliderTicks), '?')).toBe('lit')
    expect(readVolatile(asField<boolean>(parsed.sliderModelRing), true)).toBe(false)
    expect(readVolatile(asField<string>(parsed.sliderParticleShape), '?')).toBe('circle')
    expect(readVolatile(asField<string>(parsed.sliderParticleSymbol), '?')).toBe('✦')
    expect(DEFAULT_CONFIG.sliderTicks).toBe('lit')
    expect(DEFAULT_CONFIG.sliderModelRing).toBe(false)
    expect(DEFAULT_CONFIG.sliderParticleShape).toBe('circle')
    expect(DEFAULT_CONFIG.sliderParticleSymbol).toBe('✦')
    expect(SLIDER_TICKS).toHaveLength(3)
    expect(SLIDER_PARTICLE_SHAPES).toHaveLength(4)
  })

  it('Config 把 7 个新字段作为 live volatile ref 下发（0.1.7 协议）', () => {
    const parsed = Config(asConfig({}))
    for (const field of [...COLORS, 'sliderTicks', 'sliderModelRing', 'sliderParticleShape', 'sliderParticleSymbol'] as const) {
      const value: unknown = parsed[field]
      expect(typeof value, field).toBe('object')
      expect(typeof (value as { get?: unknown }).get, field).toBe('function')
    }
  })

  it('Config 校验后在册值逐字段读回', () => {
    const parsed = Config(asConfig(PALETTE))
    for (const field of COLORS) expect(readVolatile(asField<string>(parsed[field]), '?'), field).toBe(PALETTE[field])
    expect(readVolatile(asField<string>(parsed.sliderTicks), '?')).toBe('hidden')
    expect(readVolatile(asField<boolean>(parsed.sliderModelRing), false)).toBe(true)
    expect(readVolatile(asField<string>(parsed.sliderParticleShape), '?')).toBe('custom')
    expect(readVolatile(asField<string>(parsed.sliderParticleSymbol), '?')).toBe('✧')
    for (const shape of SLIDER_PARTICLE_SHAPES) {
      expect(() => Config(asConfig({ sliderParticleShape: shape }))).not.toThrow()
    }
    for (const ticks of SLIDER_TICKS) {
      expect(() => Config(asConfig({ sliderTicks: ticks }))).not.toThrow()
    }
  })

  it('LegacyConfig（≤0.1.6）同 7 字段但为普通值，不是 volatile ref', () => {
    const parsed = LegacyConfig(asConfig(PALETTE))
    for (const field of COLORS) {
      expect(typeof parsed[field], field).toBe('string')
      expect(parsed[field], field).toBe(PALETTE[field])
    }
    expect(parsed.sliderTicks).toBe('hidden')
    expect(parsed.sliderModelRing).toBe(true)
    expect(parsed.sliderParticleShape).toBe('custom')
    expect(parsed.sliderParticleSymbol).toBe('✧')
    const defaults = LegacyConfig(asConfig({}))
    for (const field of COLORS) expect(defaults[field], field).toBe('')
    expect(defaults.sliderTicks).toBe('lit')
    expect(defaults.sliderModelRing).toBe(false)
    expect(defaults.sliderParticleShape).toBe('circle')
    expect(defaults.sliderParticleSymbol).toBe('✦')
  })

  it('非法 hex / 枚举 / 非布尔 / 非字符串被 Config 与 LegacyConfig 拒绝', () => {
    for (const bad of ['red', '#fff', '#12345g', '12d1a0', '#12d1a0ff', ' #12d1a0', 123]) {
      for (const field of COLORS) {
        expect(() => Config(asConfig({ [field]: bad })), field + '=' + String(bad)).toThrow()
        expect(() => LegacyConfig(asConfig({ [field]: bad })), field + '=' + String(bad)).toThrow()
      }
    }
    for (const bad of ['glow', 'white', 1, true]) {
      expect(() => Config(asConfig({ sliderTicks: bad })), 'ticks ' + String(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderTicks: bad })), 'ticks ' + String(bad)).toThrow()
    }
    for (const bad of ['triangle', 'square', 1, ['star4']]) {
      expect(() => Config(asConfig({ sliderParticleShape: bad })), 'shape ' + String(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderParticleShape: bad })), 'shape ' + String(bad)).toThrow()
    }
    for (const bad of ['true', 1, 0, {}]) {
      expect(() => Config(asConfig({ sliderModelRing: bad })), 'ring ' + String(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderModelRing: bad })), 'ring ' + String(bad)).toThrow()
    }
    for (const bad of [1, true, ['✦'], {}]) {
      expect(() => Config(asConfig({ sliderParticleSymbol: bad })), 'symbol ' + String(bad)).toThrow()
      expect(() => LegacyConfig(asConfig({ sliderParticleSymbol: bad })), 'symbol ' + String(bad)).toThrow()
    }
    // Empty strings are legal colors (follow the theme); lowercase/uppercase hex both accepted.
    expect(() => Config(asConfig({ sliderColorStart: '', sliderColorMid: '#abcdef', sliderColorMax: '#ABCDEF' }))).not.toThrow()
  })
})
