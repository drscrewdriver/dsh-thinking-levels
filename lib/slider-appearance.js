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
export const SLIDER_THEMES = ['radiation', 'mosaic', 'neon', 'harness'];
/** Optional FX layers (default first = no effect). */
export const SLIDER_EFFECTS = ['none', 'stardust', 'nova', 'aurora'];
/** Runner thumb ids (16-frame sprites; `deepseek` is the 8-frame whale strip). */
export const RUNNER_IDS = [
    'deepseek', 'deepseek-winter', 'openai', 'claude', 'gemini',
    'grok', 'kimi', 'glm', 'qwen', 'minimax',
];
/** Every accepted `sliderThumb` value: auto + block fallback + 10 runners. */
export const SLIDER_THUMBS = ['auto', 'block', ...RUNNER_IDS];
/** Defaults: current DeepSeek look (radiation track, no extra FX, auto thumb). */
export const DEFAULT_APPEARANCE = {
    sliderTheme: 'radiation',
    sliderEffect: 'none',
    sliderThumb: 'auto',
};
const includes = (list, value) => typeof value === 'string' && list.includes(value);
export function isSliderThemeId(value) {
    return includes(SLIDER_THEMES, value);
}
export function isSliderEffectId(value) {
    return includes(SLIDER_EFFECTS, value);
}
export function isSliderThumbId(value) {
    return includes(SLIDER_THUMBS, value);
}
/**
 * Coerce an arbitrary snapshot/config value into a complete appearance.
 * Each axis is validated independently: an in-register value passes through
 * unchanged, anything else (missing field, old snapshot, unknown string,
 * non-object) falls back to that axis's default.
 */
export function normalizeAppearance(value) {
    const record = typeof value === 'object' && value !== null
        ? value
        : {};
    return {
        sliderTheme: isSliderThemeId(record.sliderTheme) ? record.sliderTheme : DEFAULT_APPEARANCE.sliderTheme,
        sliderEffect: isSliderEffectId(record.sliderEffect) ? record.sliderEffect : DEFAULT_APPEARANCE.sliderEffect,
        sliderThumb: isSliderThumbId(record.sliderThumb) ? record.sliderThumb : DEFAULT_APPEARANCE.sliderThumb,
    };
}
