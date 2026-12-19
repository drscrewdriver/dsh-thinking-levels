/**
 * Shared layout metrics (CSS px) and class tokens for the effort slider.
 *
 * Every number here is part of the slider's geometry contract: the zone is
 * `ZONE_H` tall, the track sits `TRACK_B` above the 14px label row, thumbs
 * stay fully visible at both endpoint stops (`PAD_*`), and `at()` maps a
 * 0..1 rail fraction onto the padded rail.
 */
import { WHALE_RUN_STRIP } from '../whale-mascot.ts'

/** Editor-row zone height: two staggered label rows + track + headroom for the standing girl. */
export const ZONE_H = 88
/** Track thickness; sits `TRACK_B` px above the zone bottom (above the two 14px label rows).
 * Proportioned like the reference (track ≈ knob height), not a thin wire. */
export const TRACK_H = 24
export const TRACK_B = 30
/** Horizontal inset keeping the thumb fully visible at both endpoint stops. */
export const PAD_MASCOT = 18
export const PAD_KNOB = 14
/** Thumb metrics. */
export const GIRL_W = WHALE_RUN_STRIP.frameW / 2
export const GIRL_H = WHALE_RUN_STRIP.frameH / 2
export const GIRL_B = TRACK_B + TRACK_H / 2 - 4
export const KNOB = 28
/** Flare pill sized to OUR track (the reference's 78×46 assumed a 30px track). */
export const FLARE_W = 60
export const FLARE_H = 36
/** Label row height under the track. Labels alternate between two rows below it. */
export const LABEL_H = 14

/** Bottom offset of the label at `index`: even stops on the lower row, odd stops on the upper row. */
export function labelBottom(index: number): number {
  return index % 2 === 1 ? LABEL_H + 1 : 0
}
/** Strip footprint in CSS px (asset is 2x). */
export const STRIP_CSS_W = (WHALE_RUN_STRIP.frameW * WHALE_RUN_STRIP.frames) / 2
export const STRIP_CSS_H = WHALE_RUN_STRIP.frameH / 2

/* Class tokens shared between the slider host and theme stylesheets. */
export const ZONE_CLASS = 'dsh-tl-zone'
export const RUN_CLASS = 'dsh-tl-run'
export const GIRL_CLASS = 'dsh-tl-girl'
export const KNOB_CLASS = 'dsh-tl-knob'
export const TRACK_CLASS = 'dsh-tl-track'
export const FILL_CLASS = 'dsh-tl-fill'
export const CANVAS_CLASS = 'dsh-tl-canvas'
export const FLARE_CLASS = 'dsh-tl-flare'
export const RUN_KEYFRAMES = 'dsh-tl-whale-run-keyframes'
/** Stop tick dot rendered by themes (interior stops; harness uses its nodes). */
export const TICK_CLASS = 'dsh-tl-tick'

/**
 * Tick/label/thumb x position inside the padded rail (percent of the zone).
 */
export function at(fraction: number, pad: number): string {
  return `calc(${pad}px + ${fraction} * (100% - ${2 * pad}px))`
}
