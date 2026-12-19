/**
 * Theme registry + one-time stylesheet injection.
 *
 * Each theme carries its own stylesheet; `ensureThemeStyle` mounts it once
 * under a plugin-prefixed id (the default radiation theme keeps the original
 * `dsh-thinking-levels-effort-slider` id).
 */
import type { SliderTheme } from './types.ts'
import { RADIATION_THEME, RADIATION_THEME_ID } from './radiation.tsx'

export type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
export { RADIATION_THEME, RADIATION_CSS, RADIATION_THEME_ID, RadiationTrack, drawRadiation } from './radiation.tsx'

/** Registered track themes keyed by id. RS-1 ships the default only. */
export const THEMES = {
  [RADIATION_THEME_ID]: RADIATION_THEME,
} as const

export type ThemeId = keyof typeof THEMES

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
