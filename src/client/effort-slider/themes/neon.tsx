/**
 * The `neon` theme — a flat accent capsule with stardust inside the rail.
 *
 * The track is a solid blue-violet capsule; an inline canvas seeds it with
 * deterministic stardust whose density and brightness rise with the stop.
 * At the top stop a soft-edged light wipe crosses the capsule via CSS mask,
 * so the accent is gently erased under the sweep without touching the
 * thumb or label. Reduced motion freezes the dust and still shows the wipe.
 *
 * Every rule is scoped under `.dsh-tl-zone[data-theme="neon"]` so it only
 * overrides the default sheet while a neon slider is mounted.
 */
import type { CSSProperties, JSX } from 'react'
import { TICK_CLASS, TRACK_B, TRACK_CLASS, TRACK_H, ZONE_CLASS } from '../geometry.ts'
import type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
import { lightenRgb, paletteRgbAt, rgbaOf } from '../palette.ts'
import { fillParticle, particleShapeOf, particleSymbolOf } from '../particles.ts'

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

export function drawNeon(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  context.clearRect(0, 0, width, height)
  if (width <= 0 || height <= 0) return
  const level = state.count <= 1 ? 0 : Math.min(1, Math.max(0, state.index / (state.count - 1)))
  const current = state.palette === null || state.palette === undefined ? null : paletteRgbAt(state.palette, state.fraction)
  const speed = state.dragging ? 2.4 : 1
  const shape = particleShapeOf(state)
  const symbol = particleSymbolOf(state)
  const count = Math.round(16 + 26 * level + (state.top ? 8 : 0))
  for (let i = 0; i < count; i += 1) {
    const x = Math.floor(dustNoise(i, 1) * width)
    const y = Math.floor(dustNoise(i, 2) * height)
    const twinkle = state.reducedMotion
      ? 0.82
      : 0.56 + 0.44 * Math.sin(time * 0.0036 * speed + i * 1.73)
    const alpha = Math.min(0.96, (0.24 + 0.58 * level + (state.top ? 0.12 : 0)) * twinkle)
    const size = i % 4 === 0 ? 2 : 1
    const color = current === null
      ? (state.top ? `rgba(240, 248, 255, ${alpha})` : `rgba(196, 224, 255, ${alpha})`)
      : rgbaOf(lightenRgb(current, state.top ? 0.35 : 0.1 + 0.3 * level), alpha)
    const dx = Math.min(width - size, x)
    const dy = Math.min(height - size, y)
    if (shape === 'circle') {
      context.fillStyle = color
      context.fillRect(dx, dy, size, size)
    } else {
      fillParticle(context, dx + size / 2, dy + size / 2, size === 2 ? 1.6 : 1.1, shape, symbol, color)
    }
  }

  // Rising bubbles: the signature ambient motion of the neon capsule. They
  // drift upward (and sideways on a slow sine) with a lit rim and a highlight
  // so they read as bubbles rather than dust. Reduced motion pins them to t=0.
  const still = state.reducedMotion ? 0 : time
  const bubbles = Math.round(3 + 5 * level + (state.top ? 2 : 0))
  for (let i = 0; i < bubbles; i += 1) {
    const radius = 1.1 + 2.6 * dustNoise(i, 21) + 1.1 * level
    const travel = height + radius * 2
    const base = dustNoise(i, 22) * travel
    const rise = state.reducedMotion ? 0 : (still * 0.010 * (0.7 + dustNoise(i, 23) * 0.8 + level * 0.5)) % travel
    const y = Math.max(radius, travel - ((base + rise) % travel) - radius)
    const rawX = dustNoise(i, 24) * width + Math.sin(still * 0.0016 + i * 2.1) * 2.4
    const x = Math.min(width - radius, Math.max(radius, rawX))
    const twinkle = state.reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(still * 0.0028 + i * 1.9)
    const alpha = Math.min(0.8, (0.16 + 0.3 * level + (state.top ? 0.1 : 0)) * twinkle)
    const body = current === null
      ? `rgba(236, 246, 255, ${alpha * 0.18})`
      : rgbaOf(lightenRgb(current, 0.55), alpha * 0.18)
    const rim = current === null
      ? `rgba(236, 246, 255, ${alpha * 0.9})`
      : rgbaOf(lightenRgb(current, 0.5), alpha * 0.9)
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

  // Drifting four-point stars: a slower, larger sparkle layer above the dust.
  const stars = Math.round(2 + 3 * level + (state.top ? 1 : 0))
  for (let i = 0; i < stars; i += 1) {
    const x = Math.min(width - 2, Math.max(2, dustNoise(i, 31) * width + Math.sin(still * 0.0011 + i * 2.3) * 3))
    const y = state.reducedMotion
      ? dustNoise(i, 32) * height
      : ((dustNoise(i, 32) * height + still * 0.008 * (0.6 + level)) % height + height) % height
    const pulse = state.reducedMotion ? 0.75 : 0.55 + 0.45 * Math.sin(still * 0.004 + i * 2.1)
    const size = (1.4 + 2.2 * dustNoise(i, 33) + level) * pulse
    const alpha = Math.min(0.95, (0.35 + 0.5 * level + (state.top ? 0.1 : 0)) * pulse)
    const color = current === null
      ? `rgba(255, 250, 240, ${alpha})`
      : rgbaOf(lightenRgb(current, 0.65), alpha)
    fillParticle(context, x, y, size, 'star4', '✦', color)
  }
}

/* ── Track surface ────────────────────────────────────────────────────── */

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
