/**
 * The `neon` theme — a flat accent capsule with a single selectable inner layer.
 *
 * The track is a solid blue-violet capsule; an inline canvas paints exactly one
 * of: rising gloss bubbles (`drawNeonBubbles`), twinkling drifting stars
 * (`drawNeonStars`) or the high/max flow of white dots (`drawNeonDots`,
 * modelled on dsh-codex-effort-slider's star sweep), chosen by `drawNeon`
 * from the single-choice `contentFx` (`bubbles` default, `none` = clean
 * capsule). All swell with the stop. The flowing dots only
 * appear in the upper range (energy ramps from 1/3 to full at the top stop),
 * spend up to 22 white points crossing the filled rail right-to-left, and
 * speed up from ~0.55× to 2× with the stop. At the top stop a soft-edged
 * light wipe crosses the capsule via CSS mask without touching the thumb or
 * label. Reduced motion freezes the layers at t=0 and still shows the wipe.
 *
 * Every rule is scoped under `.dsh-tl-zone[data-theme="neon"]` so it only
 * overrides the default sheet while a neon slider is mounted.
 */
import type { CSSProperties, JSX } from 'react'
import { TICK_CLASS, TRACK_B, TRACK_CLASS, TRACK_H, ZONE_CLASS } from '../geometry.ts'
import type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
import { lightenRgb, paletteRgbAt, rgbaOf } from '../palette.ts'
import { fillParticle, particleShapeOf, particleSymbolOf } from '../particles.ts'
import { normalizeNeonContent } from '../../../slider-appearance.ts'

export const NEON_THEME_ID = 'neon'
const DUST = 'dsh-tl-neon-dust'
const WIPE = 'dsh-tl-neon-wipe'
const SCOPED = `.${ZONE_CLASS}[data-theme="${NEON_THEME_ID}"]`

/* ── stylesheet ───────────────────────────────────────────────────────── */

export const NEON_CSS = `
${SCOPED} .${TRACK_CLASS} {
  border-radius: 999px;
  overflow: hidden;
  isolation: isolate;
  background: #3567ff;
  box-shadow:
    inset 0 1px 0 rgba(235, 244, 255, .42),
    inset 0 0 0 1px rgba(154, 190, 255, .5),
    0 3px 12px rgba(46, 88, 255, .42);
}
${SCOPED} .${TRACK_CLASS}::after { content: none; }
body:not([data-ds-dark-theme]) ${SCOPED} .${TRACK_CLASS} {
  background: #4b82ff;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .58),
    inset 0 0 0 1px rgba(86, 128, 255, .36),
    0 3px 12px rgba(64, 107, 255, .28);
}
${SCOPED} .${DUST} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mix-blend-mode: screen;
}
${SCOPED} .${WIPE} {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(236, 246, 255, .92) 30%, rgba(176, 208, 255, .86) 52%, rgba(208, 178, 255, .5) 76%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 16%, #000 78%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 16%, #000 78%, transparent 100%);
  transition: opacity 180ms ease;
}
${SCOPED}[data-top="1"] .${WIPE} { opacity: .96; }
${SCOPED}[data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(240, 248, 255, .6),
    inset 0 0 0 1px rgba(170, 204, 255, .9),
    0 0 16px rgba(96, 146, 255, .66);
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPED} .${WIPE} { transition: none; }
}
.${ZONE_CLASS}[data-palette="custom"][data-theme="${NEON_THEME_ID}"] .${TRACK_CLASS} {
  background: var(--dsh-tl-color-current);
  box-shadow:
    inset 0 1px 0 rgba(235, 244, 255, .42),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 3px 12px var(--dsh-tl-color-current);
}
body:not([data-ds-dark-theme]) .${ZONE_CLASS}[data-palette="custom"][data-theme="${NEON_THEME_ID}"] .${TRACK_CLASS} {
  background: var(--dsh-tl-color-current);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .58),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 3px 12px var(--dsh-tl-color-current);
}
.${ZONE_CLASS}[data-palette="custom"][data-theme="${NEON_THEME_ID}"] .${WIPE} {
  background: linear-gradient(90deg, transparent 0%, var(--dsh-tl-color-start) 22%, var(--dsh-tl-color-mid) 40%, var(--dsh-tl-color-current) 58%, var(--dsh-tl-color-max) 78%, transparent 100%);
}
.${ZONE_CLASS}[data-palette="custom"][data-theme="${NEON_THEME_ID}"][data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(240, 248, 255, .6),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 0 16px var(--dsh-tl-color-current);
}
`

/* ── canvas painter ───────────────────────────────────────────────────── */

/** Deterministic per-particle hash in [0, 1) — no per-frame randomness. */
function dustNoise(index: number, salt: number): number {
  const n = Math.sin(index * 91.7 + salt * 237.3) * 43758.5453
  return n - Math.floor(n)
}

/**
 * Layer 1 — bubbles: translucent gloss spheres rising through the capsule.
 * Each has a tinted body, a lit rim and a small top-left highlight; they
 * drift upward with a slow sideways sway. Reduced motion pins them to t=0.
 * The layer never clears the canvas so the host can compose it with stars.
 */
export function drawNeonBubbles(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  if (!(width > 0) || !(height > 0)) return
  const level = state.count <= 1 ? 0 : Math.min(1, Math.max(0, state.index / (state.count - 1)))
  const current = state.palette === null || state.palette === undefined ? null : paletteRgbAt(state.palette, state.fraction)
  const still = state.reducedMotion ? 0 : time
  const speed = state.dragging ? 2.4 : 1.35
  const bubbles = Math.round(3 + 5 * level + (state.top ? 2 : 0))
  for (let i = 0; i < bubbles; i += 1) {
    const radius = 1.2 + 2.7 * dustNoise(i, 21) + 1.2 * level
    const travel = height + radius * 2
    const base = dustNoise(i, 22) * travel
    const rise = state.reducedMotion
      ? 0
      : (still * 0.010 * speed * (0.7 + dustNoise(i, 23) * 0.8 + level * 0.5)) % travel
    const y = Math.max(radius, Math.min(height - radius, travel - ((base + rise) % travel) - radius))
    const sway = state.reducedMotion ? 0 : Math.sin(still * 0.0016 * speed + i * 2.3) * 2.6
    const x = Math.min(width - radius, Math.max(radius, dustNoise(i, 24) * width + sway))
    const twinkle = state.reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(still * 0.0028 * speed + i * 1.9)
    const alpha = Math.min(0.86, (0.18 + 0.32 * level + (state.top ? 0.1 : 0)) * twinkle)
    const body = current === null
      ? `rgba(236, 246, 255, ${alpha * 0.18})`
      : rgbaOf(lightenRgb(current, 0.55), alpha * 0.18)
    const rim = current === null
      ? (state.top ? `rgba(240, 248, 255, ${alpha * 0.92})` : `rgba(236, 246, 255, ${alpha * 0.9})`)
      : rgbaOf(lightenRgb(current, state.top ? 0.35 : 0.1 + 0.3 * level), alpha * 0.9)
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fillStyle = body
    context.fill()
    context.strokeStyle = rim
    context.lineWidth = 1
    context.stroke()
    context.beginPath()
    context.arc(x - radius * 0.3, y - radius * 0.3, Math.max(0.5, radius * 0.22), 0, Math.PI * 2)
    context.fillStyle = `rgba(255, 255, 255, ${alpha})`
    context.fill()
  }
}

/**
 * Layer 2 — stars: twinkling four-point sparkles drifting through the
 * capsule. They pulse and glide on a slower cycle than the bubbles so the
 * two elements stay visually distinct. `particleShape` can swap the sparkle
 * for a diamond or the custom glyph; `circle` keeps the classic four-point
 * star for this layer. Reduced motion pins the field to t=0.
 */
export function drawNeonStars(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  if (!(width > 0) || !(height > 0)) return
  const level = state.count <= 1 ? 0 : Math.min(1, Math.max(0, state.index / (state.count - 1)))
  const current = state.palette === null || state.palette === undefined ? null : paletteRgbAt(state.palette, state.fraction)
  const shapeInput = particleShapeOf(state)
  const shape = shapeInput === 'circle' ? 'star4' : shapeInput
  const symbol = particleSymbolOf(state)
  const still = state.reducedMotion ? 0 : time
  const speed = state.dragging ? 2.1 : 1.2
  const stars = Math.round(2 + 3 * level + (state.top ? 1 : 0))
  for (let i = 0; i < stars; i += 1) {
    const drift = state.reducedMotion ? 0 : Math.sin(still * 0.0012 * speed + i * 2.3) * 3.2
    const x = Math.min(width - 2, Math.max(2, dustNoise(i, 31) * width + drift))
    const y = state.reducedMotion
      ? dustNoise(i, 32) * height
      : ((dustNoise(i, 32) * height + still * 0.008 * speed * (0.6 + dustNoise(i, 34) * 0.5 + level * 0.4)) % height + height) % height
    const pulse = state.reducedMotion ? 0.78 : 0.55 + 0.45 * Math.sin(still * 0.0042 * speed + i * 2.1)
    const size = (1.4 + 2.2 * dustNoise(i, 33) + level) * pulse
    const alpha = Math.min(0.95, (0.35 + 0.5 * level + (state.top ? 0.1 : 0)) * pulse)
    const color = current === null
      ? `rgba(255, 250, 240, ${alpha})`
      : rgbaOf(lightenRgb(current, 0.65), alpha)
    fillParticle(context, x, y, size, shape, symbol, color)
  }
}

/* ── flowing white dots (high/max star sweep) ─────────────────────────── */

/** Number of white flow dots in the starfield pool (matches the reference's 22). */
export const NEON_FLOW_DOT_COUNT = 22
/** Positional energy ramp start: dots begin to appear past the first third. */
export const NEON_FLOW_ENERGY_START = 1 / 3
const GOLDEN_RATIO = 0.6180339887498949

function flowHash01(index: number, salt: number): number {
  const value = ((index + 1) * salt * 2654435761) % 4294967296
  return ((value >>> 8) % 1000) / 1000
}

/**
 * The 22-dot pool: golden-ratio phases spread dots evenly along the sweep,
 * hashed height slots decorrelate vertical position from the phase so the
 * field never lines up into a diagonal.
 */
const FLOW_DOTS: readonly { y: number; phase: number }[] = (() => {
  const count = NEON_FLOW_DOT_COUNT
  const dots = Array.from({ length: count }, (_, i) => ({
    y: 0,
    phase: ((i + 1) * GOLDEN_RATIO) % 1,
  }))
  const order = Array.from({ length: count }, (_, i) => i)
  order.sort((a, b) => flowHash01(a, 71) - flowHash01(b, 71) || a - b)
  order.forEach((dotIndex, rank) => {
    dots[dotIndex]!.y = 8 + (rank / (count - 1)) * 84
  })
  return dots
})()

/** Position → energy 0..1 for the white-dot field (past 1/3, full at Max). */
export function neonFlowEnergy(fraction: number): number {
  const pct = Math.min(1, Math.max(0, fraction))
  return Math.min(1, Math.max(0, (pct - NEON_FLOW_ENERGY_START) / (1 - NEON_FLOW_ENERGY_START)))
}

/** Position → number of active flow dots (0 below 1/3, 6 at Low, 14 at High, 22 at Max for 5 stops). */
export function neonFlowDotCount(fraction: number): number {
  return Math.round(neonFlowEnergy(fraction) * NEON_FLOW_DOT_COUNT)
}

/** Position → sweep speed multiplier: ~0.55× left, 1× at high, 2× at Max. */
export function neonFlowSpeed(fraction: number): number {
  const pct = Math.min(1, Math.max(0, fraction))
  return Math.min(2, Math.max(0.55, 3 * pct - 1))
}

/**
 * Layer 3 — flowing white dots (the reference's CES star sweep). The dots
 * are 3px white circles with a soft halo that cross the *filled* portion of
 * the capsule from right to left; there is no vertical bobbing. The field
 * only fades in above the first third of the track: Low shows a sparse few,
 * High roughly half, Max all 22, each brighter/larger and moving up to 2×
 * faster at Max. Positions are pure functions of time so dragging never
 * re-phases the dots; reduced motion freezes them at t=0.
 */
export function drawNeonDots(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  if (!(width > 0) || !(height > 0)) return
  const fraction = Math.min(1, Math.max(0, state.fraction))
  const energy = neonFlowEnergy(fraction)
  if (energy <= 0) return
  const count = neonFlowDotCount(fraction)
  const speed = neonFlowSpeed(fraction)
  const still = state.reducedMotion ? 0 : time
  const travel = width + 8
  const velocity = travel * (speed / 3) / 1000
  const layerProgress = Math.min(1, Math.max(0, (fraction - 0.25) / 0.75))
  const glow = 0.45 + 0.55 * layerProgress
  const edge = fraction * width
  for (let i = 0; i < count; i += 1) {
    const dot = FLOW_DOTS[i]!
    const raw = (dot.phase * travel + still * velocity) % travel
    const x = width + 4 - raw
    if (x < -3 || x > edge) continue
    const y = (dot.y / 100) * height
    const brightness = 0.5 + 0.5 * flowHash01(i, 61)
    const fade = Math.min(1, Math.max(0, (count - i) / 2))
    const glint = i % 3 === 0 && !state.reducedMotion
      ? 1 + 0.35 * Math.max(0, Math.sin(still * 0.006 + i * 1.7))
      : 1
    const alpha = Math.min(0.98, (0.45 + 0.55 * brightness) * glow * fade)
    const radius = (1.05 + 0.55 * brightness) * glint * (0.85 + 0.25 * glow)
    context.beginPath()
    context.arc(x, y, radius * 2.3, 0, Math.PI * 2)
    context.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.2).toFixed(3)})`
    context.fill()
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`
    context.fill()
  }
}

/**
 * Composite painter: clears once, then paints only the one selected inner
 * content (`bubbles` default, `stars`, `dots`, or nothing for `none`). A
 * legacy array passed in `state.contentFx` is migrated by priority
 * bubbles > stars > dots (empty list → none).
 */
export function drawNeon(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  context.clearRect(0, 0, width, height)
  if (!(width > 0) || !(height > 0)) return
  const content = Array.isArray(state.contentFx)
    ? normalizeNeonContent(undefined, state.contentFx)
    : normalizeNeonContent(state.contentFx)
  if (content === 'dots') { drawNeonDots(context, width, height, time, state); return }
  if (content === 'bubbles') { drawNeonBubbles(context, width, height, time, state); return }
  if (content === 'stars') drawNeonStars(context, width, height, time, state)
}

export function NeonTrack({
  stops, shownIndex, count, pad, canvasRef, palette, ticks = 'lit',
}: ThemeTrackProps): JSX.Element {
  const level = count <= 1 ? 0 : shownIndex / (count - 1)
  return (
    <div
      className={TRACK_CLASS}
      style={{
        position: 'absolute',
        left: `${pad}px`,
        right: `${pad}px`,
        bottom: `${TRACK_B}px`,
        height: `${TRACK_H}px`,
      } as CSSProperties}
    >
      <div
        className={WIPE}
        style={{ '--dsh-tl-neon-level': String(level) } as CSSProperties}
      />
      <canvas ref={canvasRef} className={DUST} />
      {ticks !== 'hidden' && stops.slice(1, -1).map((stop, offset) => {
        const index = offset + 1
        const passed = index <= shownIndex
        const same = ticks === 'same'
        return (
          <div
            key={stop.id}
            className={TICK_CLASS}
            data-tick-lit={passed ? '1' : '0'}
            style={{
              position: 'absolute',
              bottom: `${TRACK_H / 2 - 2}px`,
              left: `${(index / Math.max(1, count - 1)) * 100}%`,
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: same
                ? 'rgba(255, 255, 255, .5)'
                : palette != null && passed ? 'var(--dsh-tl-color-current)' : passed ? '#ffffff' : 'rgba(255, 255, 255, .5)',
              boxShadow: same
                ? 'none'
                : palette != null && passed ? '0 0 6px var(--dsh-tl-color-current)' : passed ? '0 0 6px rgba(206, 230, 255, .95)' : 'none',
              transform: 'translateX(-50%)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        )
      })}
    </div>
  )
}

/** The neon theme: flat accent capsule + masked top-stop wipe + stardust. */
export const NEON_THEME: SliderTheme = {
  id: NEON_THEME_ID,
  palette: { start: '#3567ff', mid: '#5b6cff', max: '#9b7bff' },
  css: NEON_CSS,
  Track: NeonTrack,
  draw: drawNeon,
  animate: true,
  // Picking neon is the explicit opt-in for its ambient bubbles/starfield.
  ambient: true,
}
