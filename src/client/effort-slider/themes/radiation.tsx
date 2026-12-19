/**
 * The default `radiation` theme — a procedural canvas track FX ported from
 * dsh-reasoning-effort: three sine waves with a sharp crest, exponential
 * trail decay from the thumb, a 4px pixel grid with grain, 14 particle
 * streaks flying left, and a radial glow at the thumb — all clipped LEFT of
 * the thumb, screen-blended over the track, pixelated, with a CSS flare at
 * the thumb, theme-split tracks via `body[data-ds-dark-theme]`, a light-theme
 * progress fill, and a `[data-top]` breathe pulse. Dragging speeds and
 * brightens everything. The canvas runs a rAF loop unless
 * `prefers-reduced-motion` is set (then single frames on change).
 *
 * Everything below is the pre-split radiation implementation moved verbatim;
 * the only change is the `ThemeTrackProps` surface on the Track component.
 */
import type { CSSProperties, JSX } from 'react'
import {
  CANVAS_CLASS, FLARE_CLASS, FLARE_H, FLARE_W, FILL_CLASS, GIRL_CLASS, KNOB_CLASS, RUN_CLASS,
  RUN_KEYFRAMES, STRIP_CSS_W, TICK_CLASS, TRACK_B, TRACK_CLASS, TRACK_H, ZONE_CLASS,
} from '../geometry.ts'
import type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
import type { SliderPalette } from '../../../slider-appearance.ts'
import { lightenRgb, paletteRgbAt, rgbaOf } from '../palette.ts'

export const RADIATION_THEME_ID = 'radiation'

/* ── stylesheet ───────────────────────────────────────────────────────── */

export const RADIATION_CSS = `
.${ZONE_CLASS}:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
.${TRACK_CLASS} {
  border-radius: 999px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(100deg, #03040a 0%, #071126 22%, #101d4c 45%, #302262 70%, #5d35a0 100%);
  box-shadow:
    inset 0 1px 0 rgba(189, 199, 255, .15),
    inset 0 -1px 0 rgba(0, 0, 0, .55),
    0 3px 10px rgba(12, 17, 55, .34);
}
body[data-ds-dark-theme] .${TRACK_CLASS}::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 18% 45%, rgba(82, 130, 255, .12), transparent 24%),
    linear-gradient(90deg, rgba(0, 0, 0, .28), transparent 42%, rgba(168, 113, 255, .12));
}
body:not([data-ds-dark-theme]) .${TRACK_CLASS} {
  /* Gradient base even at 0% progress: LIGHT blue at the left deepening
     toward DARK blue at the right (matches the progress direction). */
  background: linear-gradient(90deg, #d9eafc 0%, #b3d3f5 40%, #6ba6e8 78%, #4080d8 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .9),
    inset 0 0 0 1px rgba(80, 133, 194, .14),
    0 3px 10px rgba(48, 101, 165, .13);
}
.${FILL_CLASS} {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: var(--dsh-tl-progress, 0%);
  border-radius: inherit;
  background: linear-gradient(90deg, #ffffff 0%, #d7eaff 18%, #75afea 54%, #0751ad 100%);
  transition: width 190ms cubic-bezier(.22, 1, .36, 1);
  display: none;
}
body:not([data-ds-dark-theme]) .${FILL_CLASS} { display: block; }
.${CANVAS_CLASS} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  mix-blend-mode: screen;
  pointer-events: none;
  transition: filter 140ms ease;
}
/* Screen only LIGHTENS — over the pale light-theme track it would wash the
   radiation out; paint it directly there. */
body:not([data-ds-dark-theme]) .${CANVAS_CLASS} { mix-blend-mode: normal; }
.${FLARE_CLASS} {
  position: absolute;
  width: ${FLARE_W}px;
  height: ${FLARE_H}px;
  border-radius: 50%;
  background: radial-gradient(ellipse at 100% 50%, rgba(255,255,255,.96) 0 4%, rgba(188,189,255,.8) 11%, rgba(106,87,255,.5) 28%, rgba(105,31,255,.2) 49%, transparent 74%);
  filter: blur(1.5px) saturate(1.25);
  mix-blend-mode: screen;
  transform: translate(-100%, -50%);
  transition: left 70ms linear, filter 140ms ease;
  pointer-events: none;
}
.${FLARE_CLASS}::before,
.${FLARE_CLASS}::after {
  content: "";
  position: absolute;
  inset: 50% auto auto 100%;
  border-radius: 999px;
  transform: translate(-50%, -50%);
}
.${FLARE_CLASS}::before {
  width: 52px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(100,160,255,.42), #f1ecff, rgba(193,82,255,.65), transparent);
  box-shadow: 0 0 7px #9b7cff, 0 0 13px rgba(72,132,255,.64);
}
.${FLARE_CLASS}::after {
  width: 1px;
  height: 20px;
  background: linear-gradient(180deg, transparent, rgba(196,190,255,.84), transparent);
  box-shadow: 0 0 7px #9c7cff;
}
.${ZONE_CLASS}[data-drag="1"] .${CANVAS_CLASS} { filter: saturate(1.45) brightness(1.28) contrast(1.06); }
.${ZONE_CLASS}[data-drag="1"] .${FLARE_CLASS} { filter: blur(1.5px) saturate(1.6) brightness(1.42); transition: none; }
.${KNOB_CLASS} {
  border-radius: 50%;
  background: #fff;
  border: 1px solid rgba(255, 255, 255, .94);
  box-shadow:
    0 0 0 2px rgba(92, 105, 255, .12),
    0 0 14px rgba(121, 82, 255, .48),
    0 2px 7px rgba(0, 0, 0, .3);
  transition: left 190ms cubic-bezier(.22, 1, .36, 1), transform 160ms ease, box-shadow 180ms ease;
}
.${ZONE_CLASS}[data-drag="1"] .${KNOB_CLASS} {
  transform: translateX(-50%) scale(1.07);
  transition: none;
  box-shadow:
    0 0 0 3px rgba(113, 115, 255, .25),
    0 0 20px rgba(74, 145, 255, .86),
    0 0 31px rgba(171, 53, 255, .66),
    0 3px 8px rgba(0, 0, 0, .32);
}
.${ZONE_CLASS}[data-motion="live"][data-top="1"] .${TRACK_CLASS} { animation: dsh-tl-dark-breathe 1.9s ease-in-out infinite; }
@keyframes dsh-tl-dark-breathe {
  0%, 100% { box-shadow: inset 0 1px 0 rgba(196,204,255,.16), 0 3px 10px rgba(18,25,72,.4); }
  50% { box-shadow: inset 0 1px 0 rgba(220,214,255,.24), 0 0 21px rgba(111,66,255,.5); }
}
body:not([data-ds-dark-theme]) .${ZONE_CLASS}[data-motion="live"][data-top="1"] .${TRACK_CLASS} { animation-name: dsh-tl-light-breathe; }
@keyframes dsh-tl-light-breathe {
  0%, 100% { box-shadow: inset 0 1px 0 rgba(255,255,255,.9), inset 0 0 0 1px rgba(67,124,193,.16), 0 3px 10px rgba(48,101,165,.13); }
  50% { box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 1px rgba(67,124,193,.22), 0 3px 10px rgba(31,102,190,.22), 0 0 19px rgba(31,105,201,.24); }
}
.${ZONE_CLASS}[data-motion="live"] .${RUN_CLASS} { animation: ${RUN_KEYFRAMES} 0.72s steps(8, end) infinite alternate; }
@keyframes ${RUN_KEYFRAMES} {
  from { background-position-x: 0; }
  to { background-position-x: -${STRIP_CSS_W}px; }
}
.${GIRL_CLASS} {
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, .28)) drop-shadow(0 0 5px rgba(92, 105, 255, .34));
  transform-origin: 50% 68%;
  transition: left 190ms cubic-bezier(.22, 1, .36, 1);
}
.${ZONE_CLASS}[data-drag="1"] .${GIRL_CLASS} {
  animation-duration: 0.42s;
  transition: none;
  filter: drop-shadow(0 2px 1px rgba(0, 0, 0, .28)) drop-shadow(0 0 8px rgba(87, 137, 255, .68));
}
@media (prefers-reduced-motion: reduce) {
  .${ZONE_CLASS}[data-motion="live"][data-top="1"] .${TRACK_CLASS} { animation: none; }
  .${ZONE_CLASS}[data-motion="live"] .${RUN_CLASS} { animation: none; }
  .${FLARE_CLASS}, .${FILL_CLASS}, .${KNOB_CLASS} { transition: none; }
}
/* Custom level palette (opt-in): every accent reads the root's inline vars. */
.${ZONE_CLASS}[data-palette="custom"] .${TRACK_CLASS} {
  background: linear-gradient(100deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-mid) 55%, var(--dsh-tl-color-max) 100%);
}
body:not([data-ds-dark-theme]) .${ZONE_CLASS}[data-palette="custom"] .${TRACK_CLASS} {
  background: linear-gradient(90deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-mid) 46%, var(--dsh-tl-color-current) 100%);
}
.${ZONE_CLASS}[data-palette="custom"] .${FILL_CLASS} {
  background: linear-gradient(90deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-current) 100%);
}
.${ZONE_CLASS}[data-palette="custom"] .${FLARE_CLASS} {
  background: radial-gradient(ellipse at 100% 50%, #fff 0 4%, var(--dsh-tl-color-current) 18% 34%, transparent 74%);
}
.${ZONE_CLASS}[data-palette="custom"] .${FLARE_CLASS}::before {
  background: linear-gradient(90deg, transparent, var(--dsh-tl-color-start), var(--dsh-tl-color-current), transparent);
  box-shadow: 0 0 7px var(--dsh-tl-color-current);
}
.${ZONE_CLASS}[data-palette="custom"] .${FLARE_CLASS}::after {
  background: linear-gradient(180deg, transparent, var(--dsh-tl-color-current), transparent);
  box-shadow: 0 0 7px var(--dsh-tl-color-current);
}
.${ZONE_CLASS}[data-palette="custom"] .${KNOB_CLASS} {
  background: var(--dsh-tl-color-current);
  border-color: var(--dsh-tl-color-current);
  box-shadow: 0 0 14px var(--dsh-tl-color-current), 0 2px 7px rgba(0, 0, 0, .3);
}
.${ZONE_CLASS}[data-palette="custom"] .${GIRL_CLASS},
.${ZONE_CLASS}[data-palette="custom"] .${RUN_CLASS} {
  filter: drop-shadow(0 0 6px var(--dsh-tl-color-current));
}
.${ZONE_CLASS}[data-palette="custom"][data-top="1"] .${TRACK_CLASS} {
  animation: none;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .3), inset 0 0 0 1px var(--dsh-tl-color-current), 0 0 16px var(--dsh-tl-color-current);
}
`

/* ── canvas painter ───────────────────────────────────────────────────── */

/**
 * Draw one frame of the track FX: sine-wave columns with a sharp crest and an
 * exponential trail decaying from the thumb, a 4px pixel grid with grain and a
 * radial halo around the thumb, particle streaks streaming LEFT, and a radial
 * glow at the origin — everything clipped LEFT of the thumb, theme-split by
 * the harness `data-ds-dark-theme` body attribute.
 */
interface RadiationState {
  /** Thumb x in canvas CSS px (already padded). */
  origin: number
  dragging: boolean
  /** Custom palette, or null for the stock colors. */
  palette: SliderPalette | null
  /** Thumb fraction (0..1) used to pick the palette's current color. */
  fraction: number
}

function drawRadiationFrame(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: RadiationState,
): void {
  const origin = state.origin
  const isDark = document.body.hasAttribute('data-ds-dark-theme')
  const current = state.palette === null ? null : paletteRgbAt(state.palette, state.fraction)
  const cell = 4
  const speed = state.dragging ? 2.8 : 1
  context.clearRect(0, 0, width, height)
  if (origin <= 0) return
  context.save()
  context.beginPath()
  context.rect(0, 0, origin, height)
  context.clip()
  for (let x = 0; x < origin; x += cell) {
    const delta = x + cell * 0.5 - origin
    const distance = Math.abs(delta)
    const phaseA = distance / 10 - time * 74e-4 * speed
    const phaseB = distance / 23 - time * 41e-4 * speed + 1.7
    const phaseC = distance / 40 - time * 22e-4 * speed + 3.4
    const sinA = Math.max(0, Math.sin(phaseA))
    const sinB = Math.max(0, Math.sin(phaseB))
    const sinC = Math.max(0, Math.sin(phaseC))
    const waveA = Math.pow(sinA, 2.6)
    const waveB = Math.pow(sinB, 3.2)
    const waveC = Math.pow(sinC, 4)
    const crest = Math.pow(sinA, 15) + Math.pow(sinB, 18) * 0.78
    const wave = Math.min(1, waveA * 0.76 + waveB * 0.58 + waveC * 0.32)
    const trail = 0.38 + 0.62 * Math.exp(-distance / Math.max(55, width * 0.72))
    const pillar = Math.pow(Math.max(0, Math.sin(x / 20 + time * 16e-4)), 3) * 0.27
    const columnEnergy = trail * (wave * 1.04 + pillar + crest * 0.32)
    if (columnEnergy > 0.012) {
      const nearness = Math.max(0, 1 - distance / Math.max(1, width * 0.78))
      const red = isDark ? Math.round(42 + 124 * nearness + 75 * wave) : Math.round(28 + 58 * nearness + 15 * wave)
      const green = isDark ? Math.round(56 + 58 * nearness + 44 * crest) : Math.round(88 + 72 * nearness + 30 * crest)
      const blue = isDark ? Math.round(175 + 72 * nearness + 8 * wave) : Math.round(182 + 62 * nearness)
      const alpha = isDark ? Math.min(0.88, columnEnergy * 0.72) : Math.min(0.9, columnEnergy * 0.85)
      context.fillStyle = current === null
        ? `rgba(${red}, ${green}, ${blue}, ${alpha})`
        : rgbaOf(lightenRgb(current, Math.min(0.55, columnEnergy * 0.4)), alpha)
      context.fillRect(x, 0, cell - 1, height)
    }
    for (let y = 0; y < height; y += cell) {
      const deltaY = y + cell * 0.5 - height * 0.5
      const radial = Math.hypot(delta / 38, deltaY / 11)
      const halo = Math.exp(-radial * 0.96) * 1.08
      const verticalShape = 0.58 + 0.42 * Math.cos(deltaY / height * Math.PI)
      const grain = 0.72 + 0.28 * Math.sin(x * 0.73 + y * 1.31 + time * 6e-3)
      const alpha = Math.min(0.96, (columnEnergy * 0.88 + halo + crest * 0.19) * verticalShape * grain)
      if (alpha < 0.035) continue
      const hot = Math.max(0, 1 - radial / 2.4)
      const red = isDark ? Math.round(54 + 148 * hot + 42 * wave + 35 * crest) : Math.round(20 + 92 * hot + 18 * wave)
      const green = isDark ? Math.round(68 + 78 * hot + 46 * crest) : Math.round(78 + 80 * hot + 30 * crest)
      const blue = isDark ? Math.round(186 + 64 * hot) : Math.round(188 + 62 * hot)
      context.fillStyle = current === null
        ? `rgba(${red}, ${green}, ${blue}, ${isDark ? alpha : alpha * 0.95})`
        : rgbaOf(lightenRgb(current, Math.min(0.6, 0.12 + hot * 0.55)), isDark ? alpha : alpha * 0.95)
      context.fillRect(x, y, cell - 1, cell - 1)
    }
  }
  for (let i = 0; i < 14; i += 1) {
    const travel = (time * (state.dragging ? 0.16 : 0.065) * (0.78 + i % 5 * 0.09) + i * 23) % Math.max(30, origin + 64)
    const particleX = origin - travel
    if (particleX < -24 || particleX > width + 16) continue
    const particleY = 3 + (i * 13 + Math.sin(time * 3e-3 + i) * 5) % Math.max(7, height - 6)
    const length = 4 + i % 4 * 4 + (state.dragging ? 6 : 0)
    const alpha = 0.28 + i % 5 * 0.1
    const streak = context.createLinearGradient(particleX, 0, particleX + length, 0)
    if (current === null) {
      streak.addColorStop(0, isDark ? 'rgba(72,118,255,0)' : 'rgba(24,94,184,0)')
      streak.addColorStop(0.68, isDark ? `rgba(112,135,255,${alpha})` : `rgba(36,108,202,${alpha * 0.72})`)
      streak.addColorStop(1, isDark ? `rgba(236,222,255,${Math.min(1, alpha + 0.26)})` : `rgba(103,175,248,${Math.min(0.82, alpha + 0.18)})`)
    } else {
      streak.addColorStop(0, rgbaOf(current, 0))
      streak.addColorStop(0.68, rgbaOf(current, alpha))
      streak.addColorStop(1, rgbaOf(lightenRgb(current, 0.6), Math.min(1, alpha + 0.26)))
    }
    context.fillStyle = streak
    context.fillRect(particleX, particleY, length, i % 3 === 0 ? 2 : 1)
  }
  const glow = context.createRadialGradient(origin, height / 2, 0, origin, height / 2, 24)
  if (current === null) {
    glow.addColorStop(0, isDark ? 'rgba(255,255,255,.82)' : 'rgba(255,255,255,.86)')
    glow.addColorStop(0.14, isDark ? 'rgba(183,190,255,.54)' : 'rgba(162,210,255,.48)')
    glow.addColorStop(0.44, isDark ? 'rgba(103,74,255,.28)' : 'rgba(37,112,207,.22)')
    glow.addColorStop(1, isDark ? 'rgba(86,31,210,0)' : 'rgba(25,91,181,0)')
  } else {
    glow.addColorStop(0, isDark ? 'rgba(255,255,255,.82)' : 'rgba(255,255,255,.86)')
    glow.addColorStop(0.14, rgbaOf(current, 0.54))
    glow.addColorStop(0.44, rgbaOf(current, 0.28))
    glow.addColorStop(1, rgbaOf(current, 0))
  }
  context.fillStyle = glow
  context.fillRect(origin - 26, 0, 52, height)
  context.restore()
}

/**
 * Theme painter: maps the live `ThemeDrawState` onto the radiation frame.
 * The canvas fills the padded track, so the thumb's fraction maps directly
 * onto the canvas width (no extra pad offset).
 */
export function drawRadiation(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  drawRadiationFrame(context, width, height, time, {
    origin: state.fraction * width,
    dragging: state.dragging,
    palette: state.palette ?? null,
    fraction: state.fraction,
  })
}

/* ── Track surface ────────────────────────────────────────────────────── */

/**
 * The radiation track DOM: light-theme progress fill, the screen-blended
 * radiation canvas, the flare pill, and interior stop dots.
 */
export function RadiationTrack({
  stops, fraction, shownIndex, count, pad, canvasRef, palette, ticks = 'lit',
}: ThemeTrackProps): JSX.Element {
  return (
    <div
      className={TRACK_CLASS}
      style={{
        position: 'absolute',
        left: `${pad}px`,
        right: `${pad}px`,
        bottom: `${TRACK_B}px`,
        height: `${TRACK_H}px`,
        // Drives the light-theme progress fill (dark theme is canvas-carried).
        '--dsh-tl-progress': `${fraction * 100}%`,
      } as CSSProperties}
    >
      <div className={FILL_CLASS} />
      <canvas ref={canvasRef} className={CANVAS_CLASS} />
      {/* Flare lives INSIDE the track: the pill's overflow:hidden clips the
          glow to the pill (it used to bleed above/beside it). Left is the
          fraction of the padded rail = percent of the track width. */}
      <div
        className={FLARE_CLASS}
        style={{ left: `${fraction * 100}%`, top: '50%' }}
      />
      {/* Interior stops only: the rounded end caps swallow edge dots. */}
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
              bottom: `${TRACK_H / 2 - 3.5}px`,
              left: `${(index / Math.max(1, count - 1)) * 100}%`,
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: same ? '#fff' : palette != null && passed ? 'var(--dsh-tl-color-current)' : '#fff',
              border: '1px solid var(--dsw-alias-border-l2)',
              boxSizing: 'border-box',
              transform: 'translateX(-50%)',
              pointerEvents: 'none',
              zIndex: 2,
              opacity: same ? 0.65 : passed ? 1 : 0.65,
            }}
          />
        )
      })}
    </div>
  )
}

/** The default theme: radiation track FX + the pale-knob/flare kit. */
export const RADIATION_THEME: SliderTheme = {
  id: RADIATION_THEME_ID,
  palette: { start: '#3d7dff', mid: '#7358ff', max: '#c04bff' },
  css: RADIATION_CSS,
  Track: RadiationTrack,
  draw: drawRadiation,
  animate: true,
}
