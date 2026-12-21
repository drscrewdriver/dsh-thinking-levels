import { describe, expect, it } from 'vitest'
import {
  DEEPSEEK_THUMB_STATES, DEFAULT_APPEARANCE, DEFAULT_CONTENT_FX, DEFAULT_NEON_CONTENT, DEFAULT_PALETTE, RUNNER_IDS, SLIDER_CONTENT_FX, SLIDER_EFFECTS, SLIDER_NEON_CONTENTS, SLIDER_PARTICLE_SHAPES, SLIDER_THEMES,
  SLIDER_THUMBS, SLIDER_TICKS, isSliderEffectId, isSliderParticleShapeId, isSliderThemeId, isSliderThumbId,
  isSliderTicksId, normalizeAppearance, normalizeContentFx, normalizeNeonContent, normalizeParticleSymbol,
  normalizeSliderColor, normalizeThumbOverrides, thumbOverrideKey,
} from '../src/slider-appearance.ts'

describe('slider-appearance: 三轴常量与默认值', () => {
  it('轴长度：4 主题 / 4 特效 / 10 runner / 12 滑块', () => {
    expect([...SLIDER_THEMES]).toEqual(['radiation', 'mosaic', 'neon', 'harness'])
    expect([...SLIDER_EFFECTS]).toEqual(['none', 'stardust', 'nova', 'aurora'])
    expect([...RUNNER_IDS]).toEqual([
      'deepseek', 'deepseek-winter', 'openai', 'claude', 'gemini',
      'grok', 'kimi', 'glm', 'qwen', 'minimax',
    ])
    expect([...SLIDER_THUMBS]).toEqual(['auto', 'block', ...RUNNER_IDS])
    expect(SLIDER_THEMES).toHaveLength(4)
    expect(SLIDER_EFFECTS).toHaveLength(4)
    expect(RUNNER_IDS).toHaveLength(10)
    expect(SLIDER_THUMBS).toHaveLength(12)
  })

  it('调色 facet 常量：刻度三态 + 粒子四形状', () => {
    expect([...SLIDER_TICKS]).toEqual(['lit', 'same', 'hidden'])
    expect([...SLIDER_PARTICLE_SHAPES]).toEqual(['circle', 'diamond', 'star4', 'custom'])
    expect(SLIDER_TICKS).toHaveLength(3)
    expect(SLIDER_PARTICLE_SHAPES).toHaveLength(4)
  })

  it('默认外观：三轴旧默认不变 + 7 个调色字段默认不改变现有观感', () => {
    expect(DEFAULT_PALETTE).toEqual({
      sliderColorStart: '',
      sliderColorMid: '',
      sliderColorMax: '',
      sliderTicks: 'lit',
      sliderModelRing: false,
      sliderParticleShape: 'circle',
      sliderParticleSymbol: '✦',
    })
    expect(Object.keys(DEFAULT_PALETTE)).toHaveLength(7)
    expect(DEFAULT_APPEARANCE).toEqual({
      sliderTheme: 'radiation',
      sliderEffect: 'none',
      sliderThumb: 'auto',
      sliderColorStart: '',
      sliderColorMid: '',
      sliderColorMax: '',
      sliderTicks: 'lit',
      sliderModelRing: false,
      sliderParticleShape: 'circle',
      sliderParticleSymbol: '✦',
      sliderNeonContent: 'bubbles',
    })
    expect(Object.keys(DEFAULT_APPEARANCE)).toHaveLength(11)
    expect([...SLIDER_CONTENT_FX]).toEqual(['bubbles', 'stars', 'dots'])
    expect(DEFAULT_CONTENT_FX).toEqual(['bubbles', 'stars'])
  })

  it('霓虹内容：单选 bubbles/stars/dots/none，默认 bubbles', () => {
    expect([...SLIDER_NEON_CONTENTS]).toEqual(['bubbles', 'stars', 'dots', 'none'])
    expect(DEFAULT_NEON_CONTENT).toBe('bubbles')
    for (const id of SLIDER_NEON_CONTENTS) expect(normalizeNeonContent(id)).toBe(id)
    expect(normalizeNeonContent(undefined)).toBe('bubbles')
    expect(normalizeNeonContent('plasma')).toBe('bubbles')
    expect(normalizeNeonContent(42)).toBe('bubbles')
    expect(normalizeAppearance({}).sliderNeonContent).toBe('bubbles')
    expect(normalizeAppearance({ sliderNeonContent: 'stars' }).sliderNeonContent).toBe('stars')
    expect(normalizeAppearance({ sliderNeonContent: 'none' }).sliderNeonContent).toBe('none')
    expect(normalizeAppearance({ sliderNeonContent: 'dots', sliderContentFx: ['stars'] }).sliderNeonContent).toBe('dots')
  })

  it('旧 sliderContentFx 数组迁移：新字段优先，否则按 bubbles > stars > dots 取首个，空/无效数组=none', () => {
    expect(normalizeNeonContent(undefined, ['bubbles', 'stars'])).toBe('bubbles')
    expect(normalizeNeonContent(undefined, ['stars', 'dots'])).toBe('stars')
    expect(normalizeNeonContent(undefined, ['dots'])).toBe('dots')
    expect(normalizeNeonContent(undefined, [])).toBe('none')
    expect(normalizeNeonContent(undefined, ['plasma'])).toBe('none')
    expect(normalizeNeonContent(undefined, 'stars')).toBe('bubbles')
    expect(normalizeNeonContent('invalid', ['dots'])).toBe('dots')
    expect(normalizeAppearance({ sliderContentFx: ['bubbles', 'stars'] }).sliderNeonContent).toBe('bubbles')
    expect(normalizeAppearance({ sliderContentFx: ['stars', 'dots'] }).sliderNeonContent).toBe('stars')
    expect(normalizeAppearance({ sliderContentFx: ['dots'] }).sliderNeonContent).toBe('dots')
    expect(normalizeAppearance({ sliderContentFx: [] }).sliderNeonContent).toBe('none')
    expect(normalizeAppearance({ sliderContentFx: ['bubbles', 42, null, 'dots'] }).sliderNeonContent).toBe('bubbles')
  })

  it('旧 normalizeContentFx 仍可用于旧快照：数组按注册序去重，显式空数组=全关', () => {
    expect(normalizeContentFx(undefined)).toEqual(['bubbles', 'stars'])
    expect(normalizeContentFx('bubbles')).toEqual(['bubbles', 'stars'])
    expect(normalizeContentFx(['stars'])).toEqual(['stars'])
    expect(normalizeContentFx(['dots'])).toEqual(['dots'])
    expect(normalizeContentFx(['stars', 'bubbles', 'stars', 'plasma'])).toEqual(['bubbles', 'stars'])
    expect(normalizeContentFx(['dots', 'stars', 'bubbles', 'dots', 'plasma'])).toEqual(['bubbles', 'stars', 'dots'])
    expect(normalizeContentFx([])).toEqual([])
    expect(normalizeContentFx(['plasma'])).toEqual([])
  })

  it('逐模型滑块覆盖：类型、键格式、鲸鱼两态、过滤非法项', () => {
    expect([...DEEPSEEK_THUMB_STATES]).toEqual(['deepseek', 'deepseek-winter'])
    expect(thumbOverrideKey('deepseek-official', 'deepseek-v4')).toBe('deepseek-official/deepseek-v4')
    expect(normalizeThumbOverrides(undefined)).toEqual({})
    expect(normalizeThumbOverrides(null)).toEqual({})
    expect(normalizeThumbOverrides([])).toEqual({})
    expect(normalizeThumbOverrides('x')).toEqual({})
    expect(normalizeThumbOverrides({})).toEqual({})
    expect(normalizeThumbOverrides({
      'p/glm-4': 'glm', 'p/kimi-k2': 'kimi', 'p/ds': 'deepseek-winter', 'p/auto': 'auto',
      'p/block': 'block', '': 'glm', 'p/bad': 'robot', 'p/num': 42, 'p/nil': null,
    })).toEqual({
      'p/glm-4': 'glm', 'p/kimi-k2': 'kimi', 'p/ds': 'deepseek-winter', 'p/auto': 'auto', 'p/block': 'block',
    })
  })
})

describe('slider-appearance: normalizeAppearance', () => {
  it('缺字段 / 旧快照 / 非对象 → 默认外观', () => {
    expect(normalizeAppearance(undefined)).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance(null)).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance({})).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance('neon')).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance(42)).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance({ sliderTheme: 'mosaic' })).toEqual({
      ...DEFAULT_APPEARANCE, sliderTheme: 'mosaic',
    })
  })

  it('未知字符串逐轴回落，已合法的轴保持不变', () => {
    expect(normalizeAppearance({
      sliderTheme: 'plasma', sliderEffect: 'inferno', sliderThumb: 'dragon',
    })).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance({
      sliderTheme: 'harness', sliderEffect: 'laser', sliderThumb: 'deepseek-winter',
    })).toEqual({
      ...DEFAULT_APPEARANCE, sliderTheme: 'harness', sliderEffect: 'none', sliderThumb: 'deepseek-winter',
    })
  })

  it('非法类型（数字/布尔/数组）按缺失处理', () => {
    expect(normalizeAppearance({ sliderTheme: 1, sliderEffect: true, sliderThumb: ['auto'] }))
      .toEqual(DEFAULT_APPEARANCE)
  })

  it('全部旧三轴合法值原样通过（4 × 4 × 12 = 192 组合）且保留调色默认', () => {
    let checked = 0
    for (const sliderTheme of SLIDER_THEMES) {
      for (const sliderEffect of SLIDER_EFFECTS) {
        for (const sliderThumb of SLIDER_THUMBS) {
          const input = { sliderTheme, sliderEffect, sliderThumb }
          expect(normalizeAppearance(input)).toEqual({ ...DEFAULT_APPEARANCE, ...input })
          checked += 1
        }
      }
    }
    expect(checked).toBe(192)
  })

  it('合法调色 facet 值原样通过', () => {
    const input = {
      sliderColorStart: '#12d1a0',
      sliderColorMid: '#4a84ff',
      sliderColorMax: '#c04bff',
      sliderTicks: 'same',
      sliderModelRing: true,
      sliderParticleShape: 'diamond',
      sliderParticleSymbol: '✧',
    }
    expect(normalizeAppearance(input)).toEqual({ ...DEFAULT_APPEARANCE, ...input })
    expect(normalizeAppearance({ ...input, sliderTicks: 'hidden', sliderParticleShape: 'star4' }))
      .toEqual({ ...DEFAULT_APPEARANCE, ...input, sliderTicks: 'hidden', sliderParticleShape: 'star4' })
    expect(normalizeAppearance({ ...input, sliderParticleShape: 'custom', sliderParticleSymbol: '✦' }))
      .toEqual({ ...DEFAULT_APPEARANCE, ...input, sliderParticleShape: 'custom', sliderParticleSymbol: '✦' })
  })

  it('颜色字段：仅收 #rrggbb 并存小写，其余回落为空串', () => {
    expect(normalizeAppearance({
      sliderColorStart: '#12D1A0', sliderColorMid: '#4a84ff', sliderColorMax: '#C04BFF',
    })).toMatchObject({ sliderColorStart: '#12d1a0', sliderColorMid: '#4a84ff', sliderColorMax: '#c04bff' })
    for (const bad of ['red', '#fff', '#12345g', '12d1a0', '#12d1a0ff', ' #12d1a0', 42, true, ['#12d1a0'], {}, null]) {
      expect(normalizeSliderColor(bad)).toBe('')
      expect(normalizeAppearance({
        sliderColorStart: bad, sliderColorMid: bad, sliderColorMax: bad,
      })).toMatchObject({ sliderColorStart: '', sliderColorMid: '', sliderColorMax: '' })
    }
  })

  it('sliderParticleSymbol：取首个非空白字形，空/空白/非字符串回落 ✦', () => {
    expect(normalizeParticleSymbol('  ✦ x')).toBe('✦')
    expect(normalizeParticleSymbol('  星尘')).toBe('星')
    expect(normalizeParticleSymbol('\t\n✧')).toBe('✧')
    expect(normalizeParticleSymbol('😀ab')).toBe('😀')
    expect(normalizeParticleSymbol('')).toBe('✦')
    expect(normalizeParticleSymbol('   \t ')).toBe('✦')
    expect(normalizeParticleSymbol(42)).toBe('✦')
    expect(normalizeParticleSymbol(undefined)).toBe('✦')
    expect(normalizeAppearance({ sliderParticleSymbol: '  ◆ xy' }).sliderParticleSymbol).toBe('◆')
    expect(normalizeAppearance({ sliderParticleShape: 'custom', sliderParticleSymbol: '   ' }))
      .toMatchObject({ sliderParticleShape: 'custom', sliderParticleSymbol: '✦' })
  })

  it('刻度 / 彩环 / 粒子形状非法值逐字段回落默认', () => {
    expect(normalizeAppearance({
      sliderTicks: 'glow', sliderModelRing: 'true', sliderParticleShape: 'triangle',
    })).toMatchObject({ sliderTicks: 'lit', sliderModelRing: false, sliderParticleShape: 'circle' })
    expect(normalizeAppearance({
      sliderTicks: 1, sliderModelRing: 1, sliderParticleShape: ['star4'],
    })).toMatchObject({ sliderTicks: 'lit', sliderModelRing: false, sliderParticleShape: 'circle' })
    expect(normalizeAppearance({ sliderTicks: 'hidden', sliderModelRing: false, sliderParticleShape: 'custom' }))
      .toMatchObject({ sliderTicks: 'hidden', sliderModelRing: false, sliderParticleShape: 'custom' })
  })

  it('类型守卫只在册', () => {
    expect(SLIDER_THEMES.every(isSliderThemeId)).toBe(true)
    expect(SLIDER_EFFECTS.every(isSliderEffectId)).toBe(true)
    expect(SLIDER_THUMBS.every(isSliderThumbId)).toBe(true)
    expect(SLIDER_TICKS.every(isSliderTicksId)).toBe(true)
    expect(SLIDER_PARTICLE_SHAPES.every(isSliderParticleShapeId)).toBe(true)
    expect(isSliderThemeId('codex')).toBe(false)
    expect(isSliderEffectId('halo')).toBe(false)
    expect(isSliderThumbId('robot')).toBe(false)
    expect(isSliderThumbId(null)).toBe(false)
    expect(isSliderTicksId('white')).toBe(false)
    expect(isSliderParticleShapeId('triangle')).toBe(false)
  })
})
