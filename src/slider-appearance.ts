/**
 * Pure slider-appearance model shared by the host config and the client.
 *
 * Three orthogonal axes describe how the effort slider looks:
 *  - `sliderTheme`  : the track theme (`radiation` default, `mosaic`, `neon`, `harness`).
 *  - `sliderEffect` : the optional second-layer FX (`none` default, `stardust`, `nova`, `aurora`).
 *  - `sliderThumb`  : the thumb — `auto` matches the model family, `block` forces the
 *                     plain square fallback, the 10 runner ids pin a specific runner.
 *
 * Any combination of the three is legal (4 × 4 × 12 = 192). The module has no
 * runtime dependencies so both the host (config schema) and the browser
 * bundle can import it.
 */

/** Track themes (default first). */
export const SLIDER_THEMES = ['radiation', 'mosaic', 'neon', 'harness'] as const
/** Optional FX layers (default first = no effect). */
export const SLIDER_EFFECTS = ['none', 'stardust', 'nova', 'aurora'] as const
/** Runner thumb ids (16-frame sprites; `deepseek` is the 8-frame whale strip). */
export const RUNNER_IDS = [
  'deepseek', 'deepseek-winter', 'openai', 'claude', 'gemini',
  'grok', 'kimi', 'glm', 'qwen', 'minimax',
] as const
/** Every accepted `sliderThumb` value: auto + block fallback + 10 runners. */
export const SLIDER_THUMBS = ['auto', 'block', ...RUNNER_IDS] as const

export type SliderThemeId = (typeof SLIDER_THEMES)[number]
export type SliderEffectId = (typeof SLIDER_EFFECTS)[number]
export type RunnerId = (typeof RUNNER_IDS)[number]
export type SliderThumbId = (typeof SLIDER_THUMBS)[number]

/** The three-axis appearance setting. */
export interface SliderAppearance {
  sliderTheme: SliderThemeId
  sliderEffect: SliderEffectId
  sliderThumb: SliderThumbId
}

/** Defaults: current DeepSeek look (radiation track, no extra FX, auto thumb). */
export const DEFAULT_APPEARANCE: SliderAppearance = {
  sliderTheme: 'radiation',
  sliderEffect: 'none',
  sliderThumb: 'auto',
}

const includes = <T extends string>(list: readonly T[], value: unknown): value is T =>
  typeof value === 'string' && (list as readonly string[]).includes(value)

export function isSliderThemeId(value: unknown): value is SliderThemeId {
  return includes(SLIDER_THEMES, value)
}

export function isSliderEffectId(value: unknown): value is SliderEffectId {
  return includes(SLIDER_EFFECTS, value)
}

export function isSliderThumbId(value: unknown): value is SliderThumbId {
  return includes(SLIDER_THUMBS, value)
}

/**
 * Coerce an arbitrary snapshot/config value into a complete appearance.
 * Each axis is validated independently: an in-register value passes through
 * unchanged, anything else (missing field, old snapshot, unknown string,
 * non-object) falls back to that axis's default.
 */
export function normalizeAppearance(value: unknown): SliderAppearance {
  const record = typeof value === 'object' && value !== null
    ? value as Record<string, unknown>
    : {}
  return {
    sliderTheme: isSliderThemeId(record.sliderTheme) ? record.sliderTheme : DEFAULT_APPEARANCE.sliderTheme,
    sliderEffect: isSliderEffectId(record.sliderEffect) ? record.sliderEffect : DEFAULT_APPEARANCE.sliderEffect,
    sliderThumb: isSliderThumbId(record.sliderThumb) ? record.sliderThumb : DEFAULT_APPEARANCE.sliderThumb,
  }
}
