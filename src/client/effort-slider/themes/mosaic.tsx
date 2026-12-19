/**
 * The `mosaic` theme — a canvas particle wall behind the effort slider.
 *
 * A 4px pixel-cell lattice that is sparse on the left and dense on the
 * right; each cell's chance to light, its brightness and its saturation
 * rise with the selected stop, so a higher level reads as a fuller, hotter
 * wall. On the top stop the whole wall lights up with a travelling pulse.
 * Reduced motion paints one static frame (no rAF) with the pulse frozen.
 *
 * The stylesheet is scoped under `.dsh-tl-zone[data-theme="mosaic"]` so it
 * overrides the default radiation sheet (also in the document) only while a
 * mosaic slider is on screen.
 */
import type { CSSProperties, JSX } from 'react'
import { TICK_CLASS, TRACK_B, TRACK_CLASS, TRACK_H, ZONE_CLASS } from '../geometry.ts'
import type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
import { lightenRgb, paletteRgbAt, rgbaOf } from '../palette.ts'
import { fillParticle, particleShapeOf, particleSymbolOf } from '../particles.ts'

export const MOSAIC_THEME_ID = 'mosaic'
const CANVAS = 'dsh-tl-mosaic-canvas'
const GRID = 'dsh-tl-mosaic-grid'
const SCOPED = `.${ZONE_CLASS}[data-theme="${MOSAIC_THEME_ID}"]`

/* ── stylesheet ───────────────────────────────────────────────────────── */

export const MOSAIC_CSS = `
${SCOPED} .${TRACK_CLASS} {
  border-radius: 8px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(90deg, #05070f 0%, #0a1026 46%, #101a44 100%);
  box-shadow:
    inset 0 1px 0 rgba(160, 196, 255, .16),
    inset 0 0 0 1px rgba(96, 130, 255, .24),
    0 3px 10px rgba(8, 12, 42, .42);
}
${SCOPED} .${TRACK_CLASS}::after { content: none; }
body:not([data-ds-dark-theme]) ${SCOPED} .${TRACK_CLASS} {
  background: linear-gradient(90deg, #0a1026 0%, #12204a 46%, #1b2d6b 100%);
  box-shadow:
    inset 0 1px 0 rgba(200, 222, 255, .22),
    inset 0 0 0 1px rgba(104, 140, 255, .3),
    0 3px 10px rgba(24, 44, 110, .26);
}
${SCOPED} .${CANVAS} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
${SCOPED} .${GRID} {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: .5;
  background-image:
    linear-gradient(rgba(118, 150, 255, .16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(118, 150, 255, .16) 1px, transparent 1px);
  background-size: 8px 8px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .5) 34%, #000 100%);
  mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .5) 34%, #000 100%);
}
${SCOPED} .${CANVAS} { image-rendering: pixelated; }
${SCOPED}[data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(196, 226, 255, .28),
    inset 0 0 0 1px rgba(126, 190, 255, .5),
    0 0 16px rgba(86, 150, 255, .5);
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPED} .${CANVAS} { image-rendering: auto; }
}
.${ZONE_CLASS}[data-palette="custom"] .${TRACK_CLASS} {
  background: linear-gradient(90deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-mid) 52%, var(--dsh-tl-color-max) 100%);
}
body:not([data-ds-dark-theme]) .${ZONE_CLASS}[data-palette="custom"] .${TRACK_CLASS} {
  background: linear-gradient(90deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-mid) 52%, var(--dsh-tl-color-max) 100%);
}
.${ZONE_CLASS}[data-palette="custom"] .${GRID} {
  opacity: .34;
  background-image:
    linear-gradient(var(--dsh-tl-color-current) 1px, transparent 1px),
    linear-gradient(90deg, var(--dsh-tl-color-current) 1px, transparent 1px);
}
.${ZONE_CLASS}[data-palette="custom"][data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .3),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 0 16px var(--dsh-tl-color-current);
}
`

/* ── canvas painter ───────────────────────────────────────────────────── */

/** Deterministic per-cell hash in [0, 1) — no per-frame randomness. */
function cellNoise(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453
  return n - Math.floor(n)
}

export function drawMosaic(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  context.clearRect(0, 0, width, height)
  if (width <= 0 || height <= 0) return
  const cell = 4
  const cols = Math.ceil(width / cell)
  const rows = Math.ceil(height / cell)
  const level = state.count <= 1 ? 0 : Math.min(1, Math.max(0, state.index / (state.count - 1)))
  const current = state.palette === null || state.palette === undefined ? null : paletteRgbAt(state.palette, state.fraction)
  const progress = Math.min(1, Math.max(0, state.fraction))
  const shape = particleShapeOf(state)
  const symbol = particleSymbolOf(state)
  const speed = state.dragging ? 2.6 : 1
  const pulse = state.reducedMotion ? 0.6 : 0.5 + 0.5 * Math.sin(time * 0.0042 * speed)
  for (let row = 0; row < rows; row += 1) {
    const ny = (row + 0.5) / rows
    const rowWeight = 0.6 + 0.4 * Math.cos((ny - 0.5) * Math.PI)
    for (let col = 0; col < cols; col += 1) {
      const nx = (col + 0.5) / cols
      const noise = cellNoise(col, row)
      // Sparse left → dense right; higher stops lift the whole fill.
      const density = 0.1 + 0.44 * nx + 0.3 * level
      if (noise > density) continue
      const passed = nx <= progress ? 1 : 0.34
      const twinkle = state.reducedMotion
        ? 0.8
        : 0.62 + 0.38 * Math.sin(time * 0.0028 * speed + noise * 40 + col * 0.45)
      const base = (0.28 + 0.5 * level + 0.34 * nx) * rowWeight * passed * twinkle
      const hot = state.top ? Math.min(1, base + 0.3 * pulse * (0.4 + 0.6 * nx)) : Math.min(1, base)
      const red = Math.round(48 + 150 * hot + (state.top ? 52 * pulse : 0))
      const green = Math.round(96 + 134 * hot)
      const blue = Math.round(206 + 49 * hot)
      const alpha = Math.min(0.96, 0.26 + 0.66 * hot)
      const color = current === null
        ? `rgba(${Math.min(255, red)}, ${Math.min(255, green)}, ${Math.min(255, blue)}, ${alpha})`
        : rgbaOf(lightenRgb(current, Math.min(0.72, hot * 0.5 + (state.top ? 0.16 * pulse : 0))), alpha)
      if (shape === 'circle') {
        context.fillStyle = color
        context.fillRect(col * cell, row * cell, cell - 1, cell - 1)
      } else {
        // Opt-in silhouettes replace the 4px pixel block with a shaped particle.
        fillParticle(context, col * cell + (cell - 1) / 2, row * cell + (cell - 1) / 2, 1.8, shape, symbol, color)
      }
    }
  }
  if (!state.top) return
  // Top stop: a horizontal light sweep across the wall (the lit crest).
  const sweep = ((state.reducedMotion ? 0.72 : (time * 0.00042 * speed) % 1) * 1.2 - 0.1) * width
  const beam = context.createLinearGradient(sweep - 26, 0, sweep + 26, 0)
  if (current === null) {
    beam.addColorStop(0, 'rgba(120, 190, 255, 0)')
    beam.addColorStop(0.5, `rgba(226, 244, 255, ${0.42 + 0.24 * pulse})`)
    beam.addColorStop(1, 'rgba(120, 190, 255, 0)')
  } else {
    beam.addColorStop(0, rgbaOf(current, 0))
    beam.addColorStop(0.5, rgbaOf(lightenRgb(current, 0.65), 0.42 + 0.24 * pulse))
    beam.addColorStop(1, rgbaOf(current, 0))
  }
  context.fillStyle = beam
  context.fillRect(Math.max(0, sweep - 26), 0, 52, height)
}

/* ── Track surface ────────────────────────────────────────────────────── */

export function MosaicTrack({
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
        className={GRID}
        style={{ '--dsh-tl-mosaic-level': String(level) } as CSSProperties}
      />
      <canvas ref={canvasRef} className={CANVAS} />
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
              bottom: `${TRACK_H / 2 - 3}px`,
              left: `${(index / Math.max(1, count - 1)) * 100}%`,
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: same
                ? 'rgba(234, 244, 255, .36)'
                : palette != null && passed ? 'var(--dsh-tl-color-current)' : passed ? '#eaf4ff' : 'rgba(234, 244, 255, .36)',
              boxShadow: same
                ? 'none'
                : palette != null && passed ? '0 0 6px var(--dsh-tl-color-current)' : passed ? '0 0 6px rgba(130, 200, 255, .9)' : 'none',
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

/** The mosaic theme: canvas particle wall + pixel grid. */
export const MOSAIC_THEME: SliderTheme = {
  id: MOSAIC_THEME_ID,
  palette: { start: '#4468ff', mid: '#6f8cff', max: '#b8d4ff' },
  css: MOSAIC_CSS,
  Track: MosaicTrack,
  draw: drawMosaic,
  animate: true,
}
