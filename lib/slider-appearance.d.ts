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
export declare const SLIDER_THEMES: readonly ["radiation", "mosaic", "neon", "harness"];
/** Optional FX layers (default first = no effect). */
export declare const SLIDER_EFFECTS: readonly ["none", "stardust", "nova", "aurora"];
/** Runner thumb ids (16-frame sprites; `deepseek` is the 8-frame whale strip). */
export declare const RUNNER_IDS: readonly ["deepseek", "deepseek-winter", "openai", "claude", "gemini", "grok", "kimi", "glm", "qwen", "minimax"];
/** Every accepted `sliderThumb` value: auto + block fallback + 10 runners. */
export declare const SLIDER_THUMBS: readonly ["auto", "block", "deepseek", "deepseek-winter", "openai", "claude", "gemini", "grok", "kimi", "glm", "qwen", "minimax"];
export type SliderThemeId = (typeof SLIDER_THEMES)[number];
export type SliderEffectId = (typeof SLIDER_EFFECTS)[number];
export type RunnerId = (typeof RUNNER_IDS)[number];
export type SliderThumbId = (typeof SLIDER_THUMBS)[number];
/** The three-axis appearance setting. */
export interface SliderAppearance {
    sliderTheme: SliderThemeId;
    sliderEffect: SliderEffectId;
    sliderThumb: SliderThumbId;
}
/** Defaults: current DeepSeek look (radiation track, no extra FX, auto thumb). */
export declare const DEFAULT_APPEARANCE: SliderAppearance;
export declare function isSliderThemeId(value: unknown): value is SliderThemeId;
export declare function isSliderEffectId(value: unknown): value is SliderEffectId;
export declare function isSliderThumbId(value: unknown): value is SliderThumbId;
/**
 * Coerce an arbitrary snapshot/config value into a complete appearance.
 * Each axis is validated independently: an in-register value passes through
 * unchanged, anything else (missing field, old snapshot, unknown string,
 * non-object) falls back to that axis's default.
 */
export declare function normalizeAppearance(value: unknown): SliderAppearance;
