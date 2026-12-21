/**
 * Theme contract for the effort slider's track layer.
 *
 * A theme owns its stylesheet (`css`), the track surface (`Track`), and
 * optionally a canvas painter (`draw`) that receives the live slider state
 * each animation frame. Themes never touch the stop geometry, value, or
 * commit path — those stay in the slider host.
 */
import type { ComponentType, RefObject } from 'react'
import type { SliderContentFxId, SliderNeonContentId, SliderPalette, SliderParticleShapeId, SliderTicksId, ThemePalette } from '../../../slider-appearance.ts'
import type { EffortStop } from '../index.tsx'

/** Live state handed to a theme's canvas painter. */
export interface ThemeDrawState {
  /** Thumb position 0..1 along the padded rail. */
  fraction: number
  /** Nearest stop index for the shown fraction. */
  index: number
  /** Total stop count (≥ 1 while rendered). */
  count: number
  /** The thumb sits on the strongest stop. */
  top: boolean
  /** A pointer gesture is in flight. */
  dragging: boolean
  /** `prefers-reduced-motion: reduce` is active (draw one static frame). */
  reducedMotion: boolean
  /** Resolved custom three-stop palette; null/absent = stock theme colors. */
  palette?: SliderPalette | null
  /** Particle silhouette for canvas particles (default `circle`). */
  particleShape?: SliderParticleShapeId
  /** Custom glyph used when `particleShape === 'custom'` (default `✦`). */
  particleSymbol?: string
  /**
   * Neon capsule inner content: one of `bubbles`/`stars`/`dots`/`none`
   * (default bubbles). A legacy stackable array is still accepted and read by
   * priority bubbles > stars > dots (empty → none).
   */
  contentFx?: SliderNeonContentId | readonly SliderContentFxId[]
}

/** Props handed to a theme's Track component. */
export interface ThemeTrackProps {
  /** Ordered stop list (already run through `orderEffortsForSlider`). */
  stops: readonly EffortStop[]
  /** Thumb position 0..1 along the padded rail. */
  fraction: number
  /** Nearest stop index for the shown fraction. */
  shownIndex: number
  /** Total stop count (≥ 1 while rendered). */
  count: number
  /** A pointer gesture is in flight. */
  dragging: boolean
  /** Rail inset in CSS px (thumb-dependent). */
  pad: number
  /** Canvas element the host drives for `draw` (null when the theme has no painter). */
  canvasRef: RefObject<HTMLCanvasElement>
  /** Resolved custom palette, or null when the theme keeps its stock colors. */
  palette?: SliderPalette | null
  /** Passed-tick style: highlighted white (default), same as the rest, hidden. */
  ticks?: SliderTicksId
  /** Particle silhouette carried for themes that paint DOM particles. */
  particleShape?: SliderParticleShapeId
  /** Custom glyph for `particleShape === 'custom'`. */
  particleSymbol?: string
}

/** One registered track theme. */
export interface SliderTheme {
  /** Stable id (also the `data-theme` attribute value). */
  id: string
  /** Stylesheet text injected once per document under a plugin-prefixed id. */
  css: string
  /** Track surface rendered inside every slider instance. */
  Track: ComponentType<ThemeTrackProps>
  /** Optional canvas painter; absent = no animated track FX. */
  draw?: (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number,
    state: ThemeDrawState,
  ) => void
  /** true = run a rAF loop while mounted (unless reduced motion). */
  animate: boolean
  /**
   * true = this theme's ambient motion is part of its identity when picked:
   * the real composer slider keeps animating even at rest (explicit opt-in via
   * the theme card), instead of staying on a single static frame.
   */
  ambient?: boolean
  /** Theme representative colors borrowed when a custom stop is left empty. */
  palette: ThemePalette
}
