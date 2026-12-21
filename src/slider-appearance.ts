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
/** Passed-tick styles: highlight white (default), same color as the rest, hidden. */
export const SLIDER_TICKS = ['lit', 'same', 'hidden'] as const
/** Particle silhouettes for effects and theme particles. */
export const SLIDER_PARTICLE_SHAPES = ['circle', 'diamond', 'star4', 'custom'] as const
/** Legacy (≤4.17.25) stackable inner content list; still read for migration. */
export const SLIDER_CONTENT_FX = ['bubbles', 'stars', 'dots'] as const
/** Selectable inner content for the neon capsule (single choice; `none` = clean capsule). */
export const SLIDER_NEON_CONTENTS = ['bubbles', 'stars', 'dots', 'none'] as const
/** The two whale-girl thumb states offered as a quick swap on DeepSeek model lines. */
export const DEEPSEEK_THUMB_STATES = ['deepseek', 'deepseek-winter'] as const

export type SliderThemeId = (typeof SLIDER_THEMES)[number]
export type SliderEffectId = (typeof SLIDER_EFFECTS)[number]
export type RunnerId = (typeof RUNNER_IDS)[number]
export type SliderThumbId = (typeof SLIDER_THUMBS)[number]
export type SliderTicksId = (typeof SLIDER_TICKS)[number]
export type SliderParticleShapeId = (typeof SLIDER_PARTICLE_SHAPES)[number]
export type SliderContentFxId = (typeof SLIDER_CONTENT_FX)[number]
export type SliderNeonContentId = (typeof SLIDER_NEON_CONTENTS)[number]
/** Per-model thumb overrides keyed by `provider/model` (see `thumbOverrideKey`). */
export type SliderThumbOverrideMap = Record<string, SliderThumbId>

/** The three-axis appearance setting plus the palette/ticks facet. */
export interface SliderAppearance {
  sliderTheme: SliderThemeId
  sliderEffect: SliderEffectId
  sliderThumb: SliderThumbId
  sliderColorStart: string
  sliderColorMid: string
  sliderColorMax: string
  sliderTicks: SliderTicksId
  sliderModelRing: boolean
  sliderParticleShape: SliderParticleShapeId
  sliderParticleSymbol: string
  /** Single inner content of the neon capsule (default bubbles). */
  sliderNeonContent: SliderNeonContentId
}

/** The seven palette-facet fields (all opt-in defaults). */
export type SliderPaletteFields = Pick<SliderAppearance,
  | 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax'
  | 'sliderTicks' | 'sliderModelRing' | 'sliderParticleShape' | 'sliderParticleSymbol'
>

/** Defaults for the palette facet: follow theme, lit ticks, ring off, circle, ✦. */
export const DEFAULT_PALETTE: SliderPaletteFields = {
  sliderColorStart: '',
  sliderColorMid: '',
  sliderColorMax: '',
  sliderTicks: 'lit',
  sliderModelRing: false,
  sliderParticleShape: 'circle',
  sliderParticleSymbol: '✦',
}

/** Default neon inner content: both bubbles and stars, as shipped in 4.17.23. */
export const DEFAULT_CONTENT_FX: readonly SliderContentFxId[] = ['bubbles', 'stars']
/** Default neon inner content after the single-choice change: bubbles only. */
export const DEFAULT_NEON_CONTENT: SliderNeonContentId = 'bubbles'

/** Defaults: current DeepSeek look (radiation track, no extra FX, auto thumb). */
export const DEFAULT_APPEARANCE: SliderAppearance = {
  sliderTheme: 'radiation',
  sliderEffect: 'none',
  sliderThumb: 'auto',
  ...DEFAULT_PALETTE,
  sliderNeonContent: DEFAULT_NEON_CONTENT,
}

/** One resolved three-stop palette (lowercase `#rrggbb`). */
export interface SliderPalette {
  start: string
  mid: string
  max: string
}

/** A theme's built-in representative colors used when a custom stop is empty. */
export type ThemePalette = SliderPalette

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/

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

export function isSliderTicksId(value: unknown): value is SliderTicksId {
  return includes(SLIDER_TICKS, value)
}

export function isSliderParticleShapeId(value: unknown): value is SliderParticleShapeId {
  return includes(SLIDER_PARTICLE_SHAPES, value)
}

/**
 * Normalize the single-choice neon content. A valid scalar wins; otherwise the
 * legacy stackable list is read by priority (bubbles > stars > dots) — an empty
 * list (or one with no recognised id) means `none`, and anything else falls
 * back to the default bubbles.
 */
export function normalizeNeonContent(value: unknown, legacy?: unknown): SliderNeonContentId {
  if (includes(SLIDER_NEON_CONTENTS, value)) return value
  if (Array.isArray(legacy)) {
    for (const id of SLIDER_CONTENT_FX) {
      if (legacy.includes(id)) return id
    }
    return 'none'
  }
  return DEFAULT_NEON_CONTENT
}

/** The override-map key for one concrete model line: `provider/model`. */
export function thumbOverrideKey(provider: string, modelId: string): string {
  return `${provider}/${modelId}`
}

/**
 * Keep only well-formed per-model thumb overrides: a plain object whose keys
 * are non-empty strings and whose values are registered thumb ids. Anything
 * else (missing, array, null, invalid entries) is dropped.
 */
export function normalizeThumbOverrides(value: unknown): SliderThumbOverrideMap {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}
  const out: SliderThumbOverrideMap = {}
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (key.length > 0 && isSliderThumbId(entry)) out[key] = entry
  }
  return out
}

/**
 * Normalize the stackable neon content selection. Missing/non-array values
 * fall back to the default (both layers); an array keeps only registered ids,
 * deduplicated in canonical order, so an explicit `[]` turns both layers off.
 * @deprecated legacy multi-select reader, kept for old snapshots; the live
 * appearance uses `normalizeNeonContent`.
 */
export function normalizeContentFx(value: unknown): SliderContentFxId[] {
  if (!Array.isArray(value)) return [...DEFAULT_CONTENT_FX]
  const chosen = new Set(value.filter((entry): entry is string => typeof entry === 'string'))
  return SLIDER_CONTENT_FX.filter((id) => chosen.has(id))
}

/** Normalize one color field: only `#rrggbb` is accepted, stored lowercase; else ''. */
export function normalizeSliderColor(value: unknown): string {
  return typeof value === 'string' && HEX_COLOR.test(value) ? value.toLowerCase() : ''
}

/** First non-whitespace code point of the symbol; empty/non-string → '✦'. */
export function normalizeParticleSymbol(value: unknown): string {
  if (typeof value !== 'string') return DEFAULT_PALETTE.sliderParticleSymbol
  for (const glyph of Array.from(value)) {
    if (glyph.trim() !== '') return glyph
  }
  return DEFAULT_PALETTE.sliderParticleSymbol
}

/**
 * Coerce an arbitrary snapshot/config value into a complete appearance.
 * Each field is validated independently: an in-register value passes through
 * (colors lowercased, symbol reduced to its first glyph), anything else
 * (missing field, old snapshot, unknown string, invalid type) falls back to
 * that field's default.
 */
export function normalizeAppearance(value: unknown): SliderAppearance {
  const record = typeof value === 'object' && value !== null
    ? value as Record<string, unknown>
    : {}
  return {
    sliderTheme: isSliderThemeId(record.sliderTheme) ? record.sliderTheme : DEFAULT_APPEARANCE.sliderTheme,
    sliderEffect: isSliderEffectId(record.sliderEffect) ? record.sliderEffect : DEFAULT_APPEARANCE.sliderEffect,
    sliderThumb: isSliderThumbId(record.sliderThumb) ? record.sliderThumb : DEFAULT_APPEARANCE.sliderThumb,
    sliderColorStart: normalizeSliderColor(record.sliderColorStart),
    sliderColorMid: normalizeSliderColor(record.sliderColorMid),
    sliderColorMax: normalizeSliderColor(record.sliderColorMax),
    sliderTicks: isSliderTicksId(record.sliderTicks) ? record.sliderTicks : DEFAULT_APPEARANCE.sliderTicks,
    sliderModelRing: typeof record.sliderModelRing === 'boolean' ? record.sliderModelRing : DEFAULT_APPEARANCE.sliderModelRing,
    sliderParticleShape: isSliderParticleShapeId(record.sliderParticleShape)
      ? record.sliderParticleShape
      : DEFAULT_APPEARANCE.sliderParticleShape,
    sliderParticleSymbol: normalizeParticleSymbol(record.sliderParticleSymbol),
    sliderNeonContent: normalizeNeonContent(record.sliderNeonContent, record.sliderContentFx),
  }
}

/**
 * Resolve a custom three-stop palette against the active theme's built-in
 * palette. Returns `null` when all three custom stops are empty so the theme
 * keeps its original hard-coded drawing path (the default look is unchanged).
 * Otherwise each empty stop borrows the theme's representative color.
 */
export function resolveSliderPalette(
  themePalette: ThemePalette,
  appearance: Pick<SliderAppearance, 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax'>,
): SliderPalette | null {
  const start = normalizeSliderColor(appearance.sliderColorStart)
  const mid = normalizeSliderColor(appearance.sliderColorMid)
  const max = normalizeSliderColor(appearance.sliderColorMax)
  if (start === '' && mid === '' && max === '') return null
  return {
    start: start !== '' ? start : normalizeSliderColor(themePalette.start),
    mid: mid !== '' ? mid : normalizeSliderColor(themePalette.mid),
    max: max !== '' ? max : normalizeSliderColor(themePalette.max),
  }
}

type Rgb = readonly [number, number, number]

function rgbOf(hex: string): Rgb {
  const value = normalizeSliderColor(hex)
  if (value === '') return [0, 0, 0]
  return [
    Number.parseInt(value.slice(1, 3), 16),
    Number.parseInt(value.slice(3, 5), 16),
    Number.parseInt(value.slice(5, 7), 16),
  ]
}

function hexOf(rgb: Rgb): string {
  const channel = (n: number): string => Math.min(255, Math.max(0, Math.round(n))).toString(16).padStart(2, '0')
  return `#${channel(rgb[0])}${channel(rgb[1])}${channel(rgb[2])}`
}

/**
 * Color of a resolved palette at position `fraction` (clamped to 0..1):
 * 0 → start, 0.5 → mid, 1 → max, linearly interpolated in RGB between stops.
 */
export function paletteColorAt(palette: SliderPalette, fraction: number): string {
  const f = Number.isFinite(fraction) ? Math.min(1, Math.max(0, fraction)) : 0
  const [from, to, t]: [Rgb, Rgb, number] = f <= 0.5
    ? [rgbOf(palette.start), rgbOf(palette.mid), f / 0.5]
    : [rgbOf(palette.mid), rgbOf(palette.max), (f - 0.5) / 0.5]
  return hexOf([
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
  ])
}
