/**
 * Theme registry + one-time stylesheet injection.
 *
 * Each theme carries its own stylesheet; `ensureThemeStyle` mounts it once
 * under a plugin-prefixed id (the default radiation theme keeps the original
 * `dsh-thinking-levels-effort-slider` id).
 */
import type { SliderTheme } from './types.ts'
import { RADIATION_THEME, RADIATION_THEME_ID } from './radiation.tsx'
import { MOSAIC_THEME, MOSAIC_THEME_ID } from './mosaic.tsx'
import { NEON_THEME, NEON_THEME_ID } from './neon.tsx'
import { HARNESS_THEME, HARNESS_THEME_ID } from './harness.tsx'

export type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
export { RADIATION_THEME, RADIATION_CSS, RADIATION_THEME_ID, RadiationTrack, drawRadiation } from './radiation.tsx'
export { MOSAIC_THEME, MOSAIC_CSS, MOSAIC_THEME_ID, MosaicTrack, drawMosaic } from './mosaic.tsx'
export { NEON_THEME, NEON_CSS, NEON_THEME_ID, NeonTrack, drawNeon } from './neon.tsx'
export { HARNESS_THEME, HARNESS_CSS, HARNESS_THEME_ID, HarnessTrack, drawHarness } from './harness.tsx'

/** Registered track themes keyed by id. */
export const THEMES = {
  [RADIATION_THEME_ID]: RADIATION_THEME,
  [MOSAIC_THEME_ID]: MOSAIC_THEME,
  [NEON_THEME_ID]: NEON_THEME,
  [HARNESS_THEME_ID]: HARNESS_THEME,
} as const

export type ThemeId = keyof typeof THEMES

/**
 * Resolve a requested theme id to a registered theme. Unknown or not-yet-
 * shipped ids fall back to the default radiation theme so a config value can
 * never crash the slider.
 */
export function resolveTheme(id: string): SliderTheme {
  return (THEMES as Record<string, SliderTheme>)[id] ?? RADIATION_THEME
}

const STYLE_PREFIX = 'dsh-thinking-levels-effort-slider'
const injected = new Set<string>()

/** The `<style>` element id used for a theme (radiation keeps the legacy id). */
export function themeStyleId(theme: SliderTheme): string {
  return theme.id === RADIATION_THEME_ID ? STYLE_PREFIX : `${STYLE_PREFIX}-${theme.id}`
}

/** Inject the theme stylesheet once per document. */
export function ensureThemeStyle(theme: SliderTheme): void {
  if (injected.has(theme.id) || document.getElementById(themeStyleId(theme)) !== null) {
    injected.add(theme.id)
    return
  }
  const style = document.createElement('style')
  style.id = themeStyleId(theme)
  style.textContent = theme.css
  document.head.appendChild(style)
  injected.add(theme.id)
}
