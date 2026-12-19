import { describe, expect, it } from 'vitest'
import {
  DEFAULT_APPEARANCE, paletteColorAt, resolveSliderPalette,
  type SliderPalette, type ThemePalette,
} from '../src/slider-appearance.ts'

const THEME: ThemePalette = { start: '#112233', mid: '#445566', max: '#778899' }
const EMPTY = { sliderColorStart: '', sliderColorMid: '', sliderColorMax: '' }

describe('slider-palette: resolveSliderPalette', () => {
  it('三段皆空（或字段缺失）返回 null，走主题原绘制', () => {
    expect(resolveSliderPalette(THEME, EMPTY)).toBeNull()
    expect(resolveSliderPalette(THEME, { ...DEFAULT_APPEARANCE })).toBeNull()
    expect(resolveSliderPalette(THEME, {
      sliderColorStart: 'not-a-color', sliderColorMid: '#fff', sliderColorMax: '#12345g',
    })).toBeNull()
  })

  it('单段覆盖：其余空段取主题内置代表色，覆盖值归一为小写', () => {
    expect(resolveSliderPalette(THEME, { ...EMPTY, sliderColorStart: '#ABCDEF' }))
      .toEqual({ start: '#abcdef', mid: '#445566', max: '#778899' })
    expect(resolveSliderPalette(THEME, { ...EMPTY, sliderColorMid: '#AABBCC' }))
      .toEqual({ start: '#112233', mid: '#aabbcc', max: '#778899' })
    expect(resolveSliderPalette(THEME, { ...EMPTY, sliderColorMax: '#00FF00' }))
      .toEqual({ start: '#112233', mid: '#445566', max: '#00ff00' })
  })

  it('三段全自定义时全部采用自定义值；单段非法视作空段回落主题', () => {
    expect(resolveSliderPalette(THEME, {
      sliderColorStart: '#12D1A0', sliderColorMid: '#4A84FF', sliderColorMax: '#C04BFF',
    })).toEqual({ start: '#12d1a0', mid: '#4a84ff', max: '#c04bff' })
    expect(resolveSliderPalette(THEME, {
      sliderColorStart: 'bogus', sliderColorMid: '#4A84FF', sliderColorMax: '',
    })).toEqual({ start: '#112233', mid: '#4a84ff', max: '#778899' })
  })
})

describe('slider-palette: paletteColorAt', () => {
  const GRAY: SliderPalette = { start: '#000000', mid: '#808080', max: '#ffffff' }
  const PRIMARY: SliderPalette = { start: '#ff0000', mid: '#00ff00', max: '#0000ff' }

  it('端点与中点：0→start、0.5→mid、1→max', () => {
    expect(paletteColorAt(GRAY, 0)).toBe('#000000')
    expect(paletteColorAt(GRAY, 0.5)).toBe('#808080')
    expect(paletteColorAt(GRAY, 1)).toBe('#ffffff')
    expect(paletteColorAt(PRIMARY, 0)).toBe('#ff0000')
    expect(paletteColorAt(PRIMARY, 0.5)).toBe('#00ff00')
    expect(paletteColorAt(PRIMARY, 1)).toBe('#0000ff')
  })

  it('分段线性 RGB 插值：中间值与四分之一/四分之三正确', () => {
    expect(paletteColorAt(GRAY, 0.25)).toBe('#404040')
    expect(paletteColorAt(GRAY, 0.75)).toBe('#c0c0c0')
    expect(paletteColorAt(PRIMARY, 0.25)).toBe('#808000')
    expect(paletteColorAt(PRIMARY, 0.75)).toBe('#008080')
    expect(paletteColorAt({ start: '#010203', mid: '#102030', max: '#405060' }, 0.1)).toBe('#04080c')
  })

  it('越界与非法 fraction 夹紧：负数→start、>1→max、NaN→start', () => {
    expect(paletteColorAt(PRIMARY, -2)).toBe('#ff0000')
    expect(paletteColorAt(PRIMARY, 3)).toBe('#0000ff')
    expect(paletteColorAt(PRIMARY, 0.51)).toBe('#00fa05')
    expect(paletteColorAt(PRIMARY, Number.NaN)).toBe('#ff0000')
  })

  it('主题代表色 + 自定义覆盖后可直接求 current 色', () => {
    const palette = resolveSliderPalette(THEME, { ...EMPTY, sliderColorMid: '#FF8800' })
    expect(palette).not.toBeNull()
    if (palette === null) return
    expect(paletteColorAt(palette, 0)).toBe('#112233')
    expect(paletteColorAt(palette, 0.5)).toBe('#ff8800')
    expect(paletteColorAt(palette, 1)).toBe('#778899')
    expect(paletteColorAt(palette, 0.25)).toBe('#88551a')
  })
})
