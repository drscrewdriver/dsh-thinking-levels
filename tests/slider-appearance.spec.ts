import { describe, expect, it } from 'vitest'
import {
  DEFAULT_APPEARANCE, RUNNER_IDS, SLIDER_EFFECTS, SLIDER_THEMES, SLIDER_THUMBS,
  isSliderEffectId, isSliderThemeId, isSliderThumbId, normalizeAppearance,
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

  it('默认外观：radiation + none + auto', () => {
    expect(DEFAULT_APPEARANCE).toEqual({
      sliderTheme: 'radiation',
      sliderEffect: 'none',
      sliderThumb: 'auto',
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
      sliderTheme: 'mosaic', sliderEffect: 'none', sliderThumb: 'auto',
    })
  })

  it('未知字符串逐轴回落，已合法的轴保持不变', () => {
    expect(normalizeAppearance({
      sliderTheme: 'plasma', sliderEffect: 'inferno', sliderThumb: 'dragon',
    })).toEqual(DEFAULT_APPEARANCE)
    expect(normalizeAppearance({
      sliderTheme: 'harness', sliderEffect: 'laser', sliderThumb: 'deepseek-winter',
    })).toEqual({
      sliderTheme: 'harness', sliderEffect: 'none', sliderThumb: 'deepseek-winter',
    })
  })

  it('非法类型（数字/布尔/数组）按缺失处理', () => {
    expect(normalizeAppearance({ sliderTheme: 1, sliderEffect: true, sliderThumb: ['auto'] }))
      .toEqual(DEFAULT_APPEARANCE)
  })

  it('全部合法值原样通过（4 × 4 × 12 = 192 组合）', () => {
    let checked = 0
    for (const sliderTheme of SLIDER_THEMES) {
      for (const sliderEffect of SLIDER_EFFECTS) {
        for (const sliderThumb of SLIDER_THUMBS) {
          const input = { sliderTheme, sliderEffect, sliderThumb }
          expect(normalizeAppearance(input)).toEqual(input)
          checked += 1
        }
      }
    }
    expect(checked).toBe(192)
  })

  it('类型守卫只在册', () => {
    expect(SLIDER_THEMES.every(isSliderThemeId)).toBe(true)
    expect(SLIDER_EFFECTS.every(isSliderEffectId)).toBe(true)
    expect(SLIDER_THUMBS.every(isSliderThumbId)).toBe(true)
    expect(isSliderThemeId('codex')).toBe(false)
    expect(isSliderEffectId('halo')).toBe(false)
    expect(isSliderThumbId('robot')).toBe(false)
    expect(isSliderThumbId(null)).toBe(false)
  })
})
