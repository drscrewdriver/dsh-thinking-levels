/**
 * Pure slider-appearance model shared by the host config and the client.
 *
 * Three orthogonal axes describe how the effort slider looks:
 *  - `sliderTheme`  : the track theme (`radiation` default, `mosaic`, `neon`, `harness`).
 *  - `sliderEffect` : the optional second-layer FX (`none` default, `stardust`, `nova`, `aurora`).
 *  - `sliderThumb`  : the thumb — `auto` matches the model family, `block` forces the
 *                     plain square fallback, the 10 runner ids pin a specific runner.
 *
 * A second, opt-in palette facet adds seven fields whose defaults leave the look
 * untouched: three level colors (`''` = follow the theme), the passed-tick style,
 * the model-button ring switch, the particle shape and its custom glyph.
 *
 * Any combination of the three axes is legal (4 × 4 × 12 = 192). The module has no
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
/** Passed-tick styles: highlight white (default), same color as the rest, hidden. */
export declare const SLIDER_TICKS: readonly ["lit", "same", "hidden"];
/** Particle silhouettes for effects and theme particles. */
export declare const SLIDER_PARTICLE_SHAPES: readonly ["circle", "diamond", "star4", "custom"];
/** Legacy (≤4.17.25) stackable inner content list; still read for migration. */
export declare const SLIDER_CONTENT_FX: readonly ["bubbles", "stars", "dots"];
/** Selectable inner content for the neon capsule (single choice; `none` = clean capsule). */
export declare const SLIDER_NEON_CONTENTS: readonly ["bubbles", "stars", "dots", "none"];
/** The two whale-girl thumb states offered as a quick swap on DeepSeek model lines. */
export declare const DEEPSEEK_THUMB_STATES: readonly ["deepseek", "deepseek-winter"];
export type SliderThemeId = (typeof SLIDER_THEMES)[number];
export type SliderEffectId = (typeof SLIDER_EFFECTS)[number];
export type RunnerId = (typeof RUNNER_IDS)[number];
export type SliderThumbId = (typeof SLIDER_THUMBS)[number];
export type SliderTicksId = (typeof SLIDER_TICKS)[number];
export type SliderParticleShapeId = (typeof SLIDER_PARTICLE_SHAPES)[number];
export type SliderContentFxId = (typeof SLIDER_CONTENT_FX)[number];
export type SliderNeonContentId = (typeof SLIDER_NEON_CONTENTS)[number];
/** Per-model thumb overrides keyed by `provider/model` (see `thumbOverrideKey`). */
export type SliderThumbOverrideMap = Record<string, SliderThumbId>;
/** The three-axis appearance setting plus the palette/ticks facet. */
export interface SliderAppearance {
    sliderTheme: SliderThemeId;
    sliderEffect: SliderEffectId;
    sliderThumb: SliderThumbId;
    sliderColorStart: string;
    sliderColorMid: string;
    sliderColorMax: string;
    sliderTicks: SliderTicksId;
    sliderModelRing: boolean;
    sliderParticleShape: SliderParticleShapeId;
    sliderParticleSymbol: string;
    /** Single inner content of the neon capsule (default bubbles). */
    sliderNeonContent: SliderNeonContentId;
}
/** The seven palette-facet fields (all opt-in defaults). */
export type SliderPaletteFields = Pick<SliderAppearance, 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax' | 'sliderTicks' | 'sliderModelRing' | 'sliderParticleShape' | 'sliderParticleSymbol'>;
/** Defaults for the palette facet: follow theme, lit ticks, ring off, circle, ✦. */
export declare const DEFAULT_PALETTE: SliderPaletteFields;
/** Default neon inner content: both bubbles and stars, as shipped in 4.17.23. */
export declare const DEFAULT_CONTENT_FX: readonly SliderContentFxId[];
/** Default neon inner content after the single-choice change: bubbles only. */
export declare const DEFAULT_NEON_CONTENT: SliderNeonContentId;
/** Defaults: current DeepSeek look (radiation track, no extra FX, auto thumb). */
export declare const DEFAULT_APPEARANCE: SliderAppearance;
/** One resolved three-stop palette (lowercase `#rrggbb`). */
export interface SliderPalette {
    start: string;
    mid: string;
    max: string;
}
/** A theme's built-in representative colors used when a custom stop is empty. */
export type ThemePalette = SliderPalette;
export declare function isSliderThemeId(value: unknown): value is SliderThemeId;
export declare function isSliderEffectId(value: unknown): value is SliderEffectId;
export declare function isSliderThumbId(value: unknown): value is SliderThumbId;
export declare function isSliderTicksId(value: unknown): value is SliderTicksId;
export declare function isSliderParticleShapeId(value: unknown): value is SliderParticleShapeId;
/**
 * Normalize the single-choice neon content. A valid scalar wins; otherwise the
 * legacy stackable list is read by priority (bubbles > stars > dots) — an empty
 * list (or one with no recognised id) means `none`, and anything else falls
 * back to the default bubbles.
 */
export declare function normalizeNeonContent(value: unknown, legacy?: unknown): SliderNeonContentId;
/** The override-map key for one concrete model line: `provider/model`. */
export declare function thumbOverrideKey(provider: string, modelId: string): string;
/**
 * Keep only well-formed per-model thumb overrides: a plain object whose keys
 * are non-empty strings and whose values are registered thumb ids. Anything
 * else (missing, array, null, invalid entries) is dropped.
 */
export declare function normalizeThumbOverrides(value: unknown): SliderThumbOverrideMap;
/**
 * Normalize the stackable neon content selection. Missing/non-array values
 * fall back to the default (both layers); an array keeps only registered ids,
 * deduplicated in canonical order, so an explicit `[]` turns both layers off.
 * @deprecated legacy multi-select reader, kept for old snapshots; the live
 * appearance uses `normalizeNeonContent`.
 */
export declare function normalizeContentFx(value: unknown): SliderContentFxId[];
/** Normalize one color field: only `#rrggbb` is accepted, stored lowercase; else ''. */
export declare function normalizeSliderColor(value: unknown): string;
/** First non-whitespace code point of the symbol; empty/non-string → '✦'. */
export declare function normalizeParticleSymbol(value: unknown): string;
/**
 * Coerce an arbitrary snapshot/config value into a complete appearance.
 * Each field is validated independently: an in-register value passes through
 * (colors lowercased, symbol reduced to its first glyph), anything else
 * (missing field, old snapshot, unknown string, invalid type) falls back to
 * that field's default.
 */
export declare function normalizeAppearance(value: unknown): SliderAppearance;
/**
 * Resolve a custom three-stop palette against the active theme's built-in
 * palette. Returns `null` when all three custom stops are empty so the theme
 * keeps its original hard-coded drawing path (the default look is unchanged).
 * Otherwise each empty stop borrows the theme's representative color.
 */
export declare function resolveSliderPalette(themePalette: ThemePalette, appearance: Pick<SliderAppearance, 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax'>): SliderPalette | null;
/**
 * Color of a resolved palette at position `fraction` (clamped to 0..1):
 * 0 → start, 0.5 → mid, 1 → max, linearly interpolated in RGB between stops.
 */
export declare function paletteColorAt(palette: SliderPalette, fraction: number): string;
