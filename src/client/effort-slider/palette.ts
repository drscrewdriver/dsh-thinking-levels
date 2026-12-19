/**
 * Small color helpers shared by the themes/effects when a custom level
 * palette is active. The default (palette === null) paths keep their original
 * hard-coded colors, so these helpers never run for the stock look.
 */
import { paletteColorAt, type SliderPalette } from '../../slider-appearance.ts'

/** RGB triple 0..255. */
export type PaletteRgb = readonly [number, number, number]

const clamp255 = (value: number): number => Math.min(255, Math.max(0, Math.round(value)))

/** Parse a normalized `#rrggbb` into an RGB triple. */
export function paletteRgb(hex: string): PaletteRgb {
  return [
    Number.parseInt(hex.slice(1, 3), 16) || 0,
    Number.parseInt(hex.slice(3, 5), 16) || 0,
    Number.parseInt(hex.slice(5, 7), 16) || 0,
  ]
}

/** Resolved RGB of the palette at a 0..1 thumb fraction. */
export function paletteRgbAt(palette: SliderPalette, fraction: number): PaletteRgb {
  return paletteRgb(paletteColorAt(palette, fraction))
}

/** Blend an RGB triple toward white by `amount` (0..1). */
export function lightenRgb(rgb: PaletteRgb, amount: number): PaletteRgb {
  const t = Math.min(1, Math.max(0, amount))
  return [
    clamp255(rgb[0] + (255 - rgb[0]) * t),
    clamp255(rgb[1] + (255 - rgb[1]) * t),
    clamp255(rgb[2] + (255 - rgb[2]) * t),
  ]
}

/** Blend two RGB triples (`t` = 0 → a, 1 → b). */
export function mixRgb(a: PaletteRgb, b: PaletteRgb, t: number): PaletteRgb {
  const k = Math.min(1, Math.max(0, t))
  return [clamp255(a[0] + (b[0] - a[0]) * k), clamp255(a[1] + (b[1] - a[1]) * k), clamp255(a[2] + (b[2] - a[2]) * k)]
}

/** CSS `rgba(...)` string with alpha clamped to 0..1. */
export function rgbaOf(rgb: PaletteRgb, alpha: number): string {
  const a = Math.round(Math.min(1, Math.max(0, alpha)) * 1000) / 1000
  return `rgba(${clamp255(rgb[0])}, ${clamp255(rgb[1])}, ${clamp255(rgb[2])}, ${a})`
}

/** CSS `rgb(...)` string. */
export function rgbOf(rgb: PaletteRgb): string {
  return `rgb(${clamp255(rgb[0])}, ${clamp255(rgb[1])}, ${clamp255(rgb[2])})`
}
