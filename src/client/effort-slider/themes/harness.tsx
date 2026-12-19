/**
 * The `harness` theme — a deep-sea slate with a glowing node chain.
 *
 * The track is a flat deep-sea blue surface. One squircle node sits on
 * every stop (`data-tl-node`, aligned to the stop ticks); a canvas layer
 * links adjacent nodes with a glowing filament, lights the passed links
 * with travelling energy packets, and haloes the reached nodes. On the top
 * stop the canvas rolls a large breaking crest across the whole track.
 * Reduced motion freezes the crest and packets into one static frame.
 *
 * Every rule is scoped under `.dsh-tl-zone[data-theme="harness"]` so it
 * only overrides the default sheet while a harness slider is mounted.
 */
import type { CSSProperties, JSX } from 'react'
import { TRACK_B, TRACK_CLASS, TRACK_H, ZONE_CLASS, at } from '../geometry.ts'
import type { SliderTheme, ThemeDrawState, ThemeTrackProps } from './types.ts'
import { lightenRgb, paletteRgbAt, rgbaOf } from '../palette.ts'
import { fillParticle, particleShapeOf, particleSymbolOf } from '../particles.ts'

export const HARNESS_THEME_ID = 'harness'
const CANVAS = 'dsh-tl-harness-canvas'
const NODE = 'dsh-tl-harness-node'
const SCOPED = `.${ZONE_CLASS}[data-theme="${HARNESS_THEME_ID}"]`
/** Horizontal inset (CSS px) shared by the canvas chain and the DOM nodes. */
export const HARNESS_PAD = 10

/* ── stylesheet ───────────────────────────────────────────────────────── */

export const HARNESS_CSS = `
${SCOPED} .${TRACK_CLASS} {
  border-radius: 8px;
  overflow: hidden;
  isolation: isolate;
  background: #061a33;
  box-shadow:
    inset 0 1px 0 rgba(150, 210, 255, .2),
    inset 0 0 0 1px rgba(64, 140, 230, .38),
    0 3px 12px rgba(4, 20, 48, .5);
}
${SCOPED} .${TRACK_CLASS}::after { content: none; }
body:not([data-ds-dark-theme]) ${SCOPED} .${TRACK_CLASS} {
  background: #0b2548;
  box-shadow:
    inset 0 1px 0 rgba(210, 236, 255, .3),
    inset 0 0 0 1px rgba(80, 150, 235, .34),
    0 3px 12px rgba(16, 44, 92, .28);
}
${SCOPED} .${CANVAS} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
${SCOPED} .${NODE} {
  position: absolute;
  top: 50%;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  pointer-events: none;
  z-index: 2;
  background: rgba(110, 164, 220, .5);
  box-shadow: inset 0 0 0 1px rgba(140, 190, 240, .45);
  transform: translate(-50%, -50%);
  transition: background 140ms ease, box-shadow 140ms ease;
}
${SCOPED} .${NODE}[data-lit="1"] {
  background: #dff4ff;
  box-shadow:
    0 0 6px rgba(128, 212, 255, .95),
    0 0 14px rgba(64, 150, 255, .6);
}
${SCOPED}[data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(196, 228, 255, .34),
    inset 0 0 0 1px rgba(112, 186, 255, .62),
    0 0 18px rgba(70, 160, 255, .55);
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPED} .${NODE} { transition: none; }
}
.${ZONE_CLASS}[data-palette="custom"][data-theme="${HARNESS_THEME_ID}"] .${TRACK_CLASS} {
  background: linear-gradient(100deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-mid) 55%, var(--dsh-tl-color-max) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .22),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 3px 12px var(--dsh-tl-color-current);
}
body:not([data-ds-dark-theme]) .${ZONE_CLASS}[data-palette="custom"][data-theme="${HARNESS_THEME_ID}"] .${TRACK_CLASS} {
  background: linear-gradient(100deg, var(--dsh-tl-color-start) 0%, var(--dsh-tl-color-mid) 55%, var(--dsh-tl-color-max) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .3),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 3px 12px var(--dsh-tl-color-current);
}
.${ZONE_CLASS}[data-palette="custom"][data-theme="${HARNESS_THEME_ID}"] .${NODE}[data-lit="1"] {
  background: var(--dsh-tl-color-current);
  box-shadow:
    0 0 6px var(--dsh-tl-color-current),
    0 0 14px var(--dsh-tl-color-current);
}
.${ZONE_CLASS}[data-palette="custom"][data-theme="${HARNESS_THEME_ID}"][data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .34),
    inset 0 0 0 1px var(--dsh-tl-color-current),
    0 0 18px var(--dsh-tl-color-current);
}
`

/* ── canvas painter ───────────────────────────────────────────────────── */

/** Deterministic per-particle hash in [0, 1) — no per-frame randomness. */
function sprayNoise(index: number, salt: number): number {
  const n = Math.sin(index * 78.233 + salt * 12.9898) * 43758.5453
  return n - Math.floor(n)
}

/** Crest height profile (0..1) at normalized x, for the top-stop wave. */
function crestProfile(nx: number, t: number): number {
  const swell = Math.sin(nx * Math.PI * 2.2 - t * 4.4)
  const ripple = Math.sin(nx * Math.PI * 5.3 - t * 6.9) * 0.35
  return 0.62 + 0.3 * swell + 0.12 * ripple
}

export function drawHarness(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: ThemeDrawState,
): void {
  context.clearRect(0, 0, width, height)
  if (width <= 0 || height <= 0) return
  const count = Math.max(1, state.count)
  const index = Math.min(count - 1, Math.max(0, state.index))
  const speed = state.dragging ? 2.2 : 1
  // Everything time-driven collapses to t=0 under reduced motion.
  const t = state.reducedMotion ? 0 : time * 0.001 * speed
  const span = Math.max(1, width - HARNESS_PAD * 2)
  const cy = height / 2
  const nodeX = (i: number): number => (count <= 1 ? width / 2 : HARNESS_PAD + (i / (count - 1)) * span)
  const current = state.palette === null || state.palette === undefined ? null : paletteRgbAt(state.palette, state.fraction)
  const shape = particleShapeOf(state)
  const symbol = particleSymbolOf(state)

  // Light chain: one filament per adjacent node pair; passed links glow.
  context.lineCap = 'round'
  for (let i = 0; i < count - 1; i += 1) {
    const x0 = nodeX(i)
    const x1 = nodeX(i + 1)
    const lit = i < index
    context.beginPath()
    context.moveTo(x0, cy)
    context.lineTo(x1, cy)
    context.strokeStyle = current === null
      ? (lit ? 'rgba(90, 190, 255, 0.34)' : 'rgba(70, 120, 180, 0.18)')
      : rgbaOf(current, lit ? 0.34 : 0.14)
    context.lineWidth = lit ? 6 : 3
    context.stroke()
    context.beginPath()
    context.moveTo(x0, cy)
    context.lineTo(x1, cy)
    context.strokeStyle = current === null
      ? (lit ? 'rgba(186, 236, 255, 0.92)' : 'rgba(110, 160, 210, 0.4)')
      : rgbaOf(lightenRgb(current, lit ? 0.55 : 0.2), lit ? 0.92 : 0.4)
    context.lineWidth = lit ? 1.6 : 1
    context.stroke()
    if (lit) {
      const phase = ((t * 0.55 + i * 0.37) % 1 + 1) % 1
      const px = x0 + (x1 - x0) * phase
      context.fillStyle = current === null ? 'rgba(220, 246, 255, 0.92)' : rgbaOf(lightenRgb(current, 0.68), 0.92)
      context.beginPath()
      context.arc(px, cy, 2.2, 0, Math.PI * 2)
      context.fill()
    }
  }

  // Top stop: a large breaking crest rolls across the whole track.
  if (state.top) {
    const amp = height * (0.38 + 0.05 * Math.sin(t * 3.1))
    const base = height * 0.72
    const gradient = context.createLinearGradient(0, 0, 0, height)
    if (current === null) {
      gradient.addColorStop(0, 'rgba(200, 244, 255, 0.78)')
      gradient.addColorStop(0.5, 'rgba(74, 170, 255, 0.42)')
      gradient.addColorStop(1, 'rgba(20, 80, 160, 0.05)')
    } else {
      gradient.addColorStop(0, rgbaOf(lightenRgb(current, 0.7), 0.78))
      gradient.addColorStop(0.5, rgbaOf(current, 0.42))
      gradient.addColorStop(1, rgbaOf(current, 0.05))
    }
    const steps = 40
    context.beginPath()
    context.moveTo(0, height)
    for (let s = 0; s <= steps; s += 1) {
      const nx = s / steps
      context.lineTo(nx * width, base - amp * crestProfile(nx, t))
    }
    context.lineTo(width, height)
    context.closePath()
    context.fillStyle = gradient
    context.fill()
    // Crisp crest highlight riding the wave top.
    context.beginPath()
    for (let s = 0; s <= steps; s += 1) {
      const nx = s / steps
      const y = base - amp * crestProfile(nx, t)
      if (s === 0) context.moveTo(nx * width, y)
      else context.lineTo(nx * width, y)
    }
    context.strokeStyle = current === null ? 'rgba(214, 244, 255, 0.92)' : rgbaOf(lightenRgb(current, 0.75), 0.92)
    context.lineWidth = 1.4
    context.stroke()
    // Flying spray droplets above the crest.
    for (let d = 0; d < 12; d += 1) {
      const nx = sprayNoise(d, 3)
      const rise = ((t * 0.6 + sprayNoise(d, 7)) % 1 + 1) % 1
      const dx = nx * width
      const dy = base - amp * 0.9 - rise * height * 0.55
      const color = current === null
        ? `rgba(196, 236, 255, ${((1 - rise) * 0.8).toFixed(3)})`
        : rgbaOf(lightenRgb(current, 0.6), (1 - rise) * 0.8)
      const top = Math.max(0, dy)
      if (shape === 'circle') {
        context.fillStyle = color
        context.fillRect(dx, top, 2, 2)
      } else {
        fillParticle(context, dx + 1, top + 1, 1.5, shape, symbol, color)
      }
    }
  }

  // Soft halo behind every reached node.
  for (let i = 0; i < count; i += 1) {
    if (i > index) continue
    const glow = context.createRadialGradient(nodeX(i), cy, 0, nodeX(i), cy, 10)
    if (current === null) {
      glow.addColorStop(0, 'rgba(190, 238, 255, 0.55)')
      glow.addColorStop(1, 'rgba(60, 150, 255, 0)')
    } else {
      glow.addColorStop(0, rgbaOf(lightenRgb(current, 0.6), 0.55))
      glow.addColorStop(1, rgbaOf(current, 0))
    }
    context.fillStyle = glow
    context.beginPath()
    context.arc(nodeX(i), cy, 10, 0, Math.PI * 2)
    context.fill()
  }
}

/* ── Track surface ────────────────────────────────────────────────────── */

export function HarnessTrack({
  stops, shownIndex, count, pad, canvasRef, ticks = 'lit',
}: ThemeTrackProps): JSX.Element {
  const denominator = Math.max(1, count - 1)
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
      <canvas ref={canvasRef} className={CANVAS} />
      {ticks !== 'hidden' && stops.map((stop, index) => {
        const passed = index <= shownIndex
        // `same` keeps every node in the dim unpassed style; `lit` (default) lights reached nodes.
        const lit = ticks === 'same' ? '0' : passed ? '1' : '0'
        return (
          <div
            key={stop.id}
            className={NODE}
            data-harness-node={index}
            data-node-index={index}
            data-tick-lit={passed ? '1' : '0'}
            data-lit={lit}
            style={{ left: at(index / denominator, HARNESS_PAD) }}
          />
        )
      })}
    </div>
  )
}

/** The harness theme: deep-sea slab + node chain + top-stop breaking wave. */
export const HARNESS_THEME: SliderTheme = {
  id: HARNESS_THEME_ID,
  palette: { start: '#2b7bff', mid: '#4aa8ff', max: '#b6ecff' },
  css: HARNESS_CSS,
  Track: HarnessTrack,
  draw: drawHarness,
  animate: true,
}
