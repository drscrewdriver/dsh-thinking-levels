/**
 * Opt-in FX layer registry for the effort slider's second appearance axis.
 *
 * A theme owns the track inside the rail; an effect paints a transparent
 * overlay canvas above the whole zone. `none` (the default) registers no
 * painter and never mounts a canvas or a rAF loop. `stardust` is the ambient
 * layer: drifting star points, a soft light ribbon, twinkling four-point
 * stars and a breathing star core at the thumb. Its tint follows the stop
 * (cool blue → violet → warm gold) and reduced motion freezes one frame.
 */
import type { SliderEffectId } from '../../slider-appearance.ts'
import type { ThemeDrawState } from './themes/types.ts'
import { lightenRgb, paletteRgbAt } from './palette.ts'
import { fillParticle, particleShapeOf, particleSymbolOf } from './particles.ts'

/** Live slider state handed to an effect painter (theme shape + burst timing). */
export interface EffectDrawState extends ThemeDrawState {
  /** performance.now() timestamp of the active nova burst, or null when idle. */
  novaBurstAt?: number | null
}

/** How long the one-shot nova burst plays (ms). */
export const NOVA_DURATION_MS = 900

/** One registered overlay effect. */
export interface EffectSpec {
  /** Stable id (also the `data-effect` root attribute value). */
  id: SliderEffectId
  /** true = keep a rAF loop running while mounted (unless reduced motion). */
  animate: boolean
  /** Canvas painter; absent = no overlay canvas is mounted. */
  draw?: (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number,
    state: EffectDrawState,
  ) => void
  /** Reserved for a future input-card halo layer. */
  halo?: boolean
}

type Rgb = readonly [number, number, number]

/** Stop tint anchors: level 0 cool blue, 0.5 violet, 1 warm gold. */
const TINT_LOW: Rgb = [118, 186, 255]
const TINT_MID: Rgb = [186, 148, 255]
const TINT_TOP: Rgb = [255, 208, 132]

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

/** Interpolated RGB tint for a 0..1 stop level. */
export function stardustTint(level: number): Rgb {
  const l = clamp01(level)
  const [from, to, t]: [Rgb, Rgb, number] = l <= 0.5
    ? [TINT_LOW, TINT_MID, l / 0.5]
    : [TINT_MID, TINT_TOP, (l - 0.5) / 0.5]
  return [
    Math.round(from[0] + (to[0] - from[0]) * t),
    Math.round(from[1] + (to[1] - from[1]) * t),
    Math.round(from[2] + (to[2] - from[2]) * t),
  ]
}

const rgba = (tint: Rgb, alpha: number): string =>
  `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, ${Math.round(clamp01(alpha) * 1000) / 1000})`

/** Deterministic per-particle hash in [0, 1) — no per-frame randomness. */
function noise(index: number, salt: number): number {
  const n = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return n - Math.floor(n)
}

function fourPointStar(context: CanvasRenderingContext2D, x: number, y: number, outer: number): void {
  const inner = outer * 0.24
  context.beginPath()
  context.moveTo(x, y - outer)
  context.lineTo(x + inner, y - inner)
  context.lineTo(x + outer, y)
  context.lineTo(x + inner, y + inner)
  context.lineTo(x, y + outer)
  context.lineTo(x - inner, y + inner)
  context.lineTo(x - outer, y)
  context.lineTo(x - inner, y - inner)
  context.closePath()
}

/** Ambient stardust pixels; the caller owns clearing the canvas. */
function paintStardust(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: EffectDrawState,
): void {
  if (!(width > 0) || !(height > 0)) return
  const level = state.count <= 1 ? 0 : clamp01(state.index / (state.count - 1))
  // A custom level palette overrides the built-in cool→violet→gold tint.
  const tint = state.palette ? paletteRgbAt(state.palette, state.fraction) : stardustTint(level)
  const t = state.reducedMotion ? 0 : time
  const pace = state.dragging ? 2 : 1
  const tick = t * 0.001 * pace
  const shape = particleShapeOf(state)
  const symbol = particleSymbolOf(state)

  // 1. Soft light ribbon weaving through the zone.
  const ribbonAlpha = 0.16 + 0.2 * level + (state.top ? 0.08 : 0)
  const ribbon = context.createLinearGradient(0, 0, width, 0)
  ribbon.addColorStop(0, rgba(tint, 0))
  ribbon.addColorStop(0.28, rgba(tint, ribbonAlpha * 0.65))
  ribbon.addColorStop(0.5, rgba(tint, ribbonAlpha))
  ribbon.addColorStop(0.74, rgba(tint, ribbonAlpha * 0.6))
  ribbon.addColorStop(1, rgba(tint, 0))
  const centerY = height * 0.52
  const amp = height * 0.12 + level * height * 0.05
  context.save()
  context.fillStyle = ribbon
  context.beginPath()
  context.moveTo(0, centerY + amp * Math.sin(tick * 2))
  for (let i = 1; i <= 8; i += 1) {
    const x = (width * i) / 8
    context.lineTo(x, centerY + amp * Math.sin(tick * 2 + i * 0.9))
  }
  for (let i = 8; i >= 0; i -= 1) {
    const x = (width * i) / 8
    context.lineTo(x, centerY + height * 0.2 + amp * Math.sin(tick * 2 + i * 0.9 + 0.7))
  }
  context.closePath()
  context.fill()
  context.restore()

  // 2. Drifting star points: denser and brighter at higher stops.
  const drift = t * 0.012 * pace
  const points = Math.round(10 + 26 * level + (state.top ? 10 : 0))
  for (let i = 0; i < points; i += 1) {
    const speed = 3 + 10 * noise(i, 1)
    const x = (((noise(i, 2) * width + drift * speed) % width) + width) % width
    const sway = state.reducedMotion ? 0 : Math.sin(t * 0.002 * pace + i * 1.9) * 1.4
    const y = Math.min(height - 1, Math.max(1, noise(i, 3) * height + sway))
    const twinkle = state.reducedMotion ? 0.8 : 0.5 + 0.5 * Math.sin(t * 0.003 * pace + i * 1.7)
    const alpha = Math.min(0.95, (0.22 + 0.5 * level + (state.top ? 0.12 : 0)) * (0.55 + 0.45 * twinkle))
    const radius = i % 5 === 0 ? 1.5 : 0.9
    fillParticle(context, x, y, radius, shape, symbol, rgba(tint, alpha))
  }

  // 3. Twinkling four-point stars scattered across the zone.
  const sparkles = 2 + Math.round(3 * level) + (state.top ? 1 : 0)
  for (let i = 0; i < sparkles; i += 1) {
    const x = width * (0.08 + 0.84 * noise(i, 11))
    const y = height * (0.18 + 0.6 * noise(i, 12))
    const pulse = state.reducedMotion ? 0.75 : 0.55 + 0.45 * Math.sin(t * 0.004 * pace + i * 2.1)
    const outer = (3 + 2.4 * noise(i, 13) + level * 1.2) * pulse
    fourPointStar(context, x, y, outer)
    context.fillStyle = state.palette
      ? rgba(lightenRgb(tint, 0.55), 0.42 + 0.46 * pulse)
      : rgba([255, 250, 240], 0.42 + 0.46 * pulse)
    context.fill()
  }

  // 4. Breathing star core riding the thumb.
  const coreX = Math.min(width - 10, 10 + state.fraction * Math.max(0, width - 20))
  const coreY = height * 0.62
  const breath = state.reducedMotion ? 0 : Math.sin(t * 0.004 * pace)
  const glowRadius = Math.max(1, 5 + 3.6 * level + 1.6 * breath)
  const halo = context.createRadialGradient(coreX, coreY, 0, coreX, coreY, glowRadius)
  halo.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
  halo.addColorStop(0.35, rgba(tint, 0.72))
  halo.addColorStop(1, rgba(tint, 0))
  context.beginPath()
  context.arc(coreX, coreY, glowRadius, 0, Math.PI * 2)
  context.fillStyle = halo
  context.fill()
  context.beginPath()
  context.arc(coreX, coreY, Math.max(0.8, glowRadius * 0.34), 0, Math.PI * 2)
  context.fillStyle = `rgba(255, 255, 255, ${0.82 + 0.14 * Math.abs(breath)})`
  context.fill()
}

/** Paint one ambient stardust frame into the overlay canvas. */
export function drawStardust(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: EffectDrawState,
): void {
  context.clearRect(0, 0, width, height)
  paintStardust(context, width, height, time, state)
}

/**
 * One-shot `nova` burst painted at the strongest stop: expanding shockwave
 * rings, a bright core flash, stars migrating into the core and three light
 * blades fanning out. Nothing is drawn until the host arms a burst on a
 * non-top → top transition (`novaBurstAt`); reduced motion never plays it.
 */
function paintNova(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: EffectDrawState,
): void {
  if (!(width > 0) || !(height > 0)) return
  if (state.reducedMotion) return
  const startedAt = state.novaBurstAt
  if (startedAt === null || startedAt === undefined) return
  const age = time - startedAt
  if (age < 0 || age > NOVA_DURATION_MS) return
  const p = clamp01(age / NOVA_DURATION_MS)
  const eased = 1 - (1 - p) * (1 - p)
  const fade = 1 - p
  const gold = state.palette ? paletteRgbAt(state.palette, state.fraction) : TINT_TOP
  const warm: Rgb = state.palette ? lightenRgb(gold, 0.45) : [255, 244, 214]
  const originX = Math.min(width - 10, 10 + state.fraction * Math.max(0, width - 20))
  const originY = height * 0.62
  const shape = particleShapeOf(state)
  const symbol = particleSymbolOf(state)

  // 1. Bright core flash.
  const flashRadius = 4 + 15 * eased
  const flash = context.createRadialGradient(originX, originY, 0, originX, originY, flashRadius)
  flash.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`)
  flash.addColorStop(0.4, rgba(gold, 0.75 * fade))
  flash.addColorStop(1, rgba(gold, 0))
  context.beginPath()
  context.arc(originX, originY, flashRadius, 0, Math.PI * 2)
  context.fillStyle = flash
  context.fill()

  // 2. Shockwave rings expanding out of the core.
  const maxRing = Math.max(20, width * 0.34)
  const rings = [
    { r: 4 + (maxRing - 4) * eased, alpha: 0.85 * fade, width: Math.max(0.5, 2.6 * fade) },
    { r: 2 + (maxRing * 0.68 - 2) * clamp01((p - 0.1) / 0.9), alpha: 0.5 * fade, width: Math.max(0.4, 1.4 * fade) },
  ]
  for (const ring of rings) {
    context.beginPath()
    context.arc(originX, originY, ring.r, 0, Math.PI * 2)
    context.lineWidth = ring.width
    context.strokeStyle = rgba(gold, ring.alpha)
    context.stroke()
  }

  // 3. Stars migrating from across the zone into the core.
  const stars = 16
  for (let i = 0; i < stars; i += 1) {
    const sx = width * noise(i, 21)
    const sy = height * (0.12 + 0.78 * noise(i, 22))
    const swirl = (1 - p) * 4 * Math.sin(i * 1.7 + p * 6)
    const x = sx + (originX - sx) * eased + swirl
    const y = sy + (originY - sy) * eased + Math.cos(i * 1.3 + p * 5) * (1 - p) * 2
    const alpha = Math.min(0.95, 0.25 + 0.7 * fade)
    fillParticle(context, x, y, i % 3 === 0 ? 1.6 : 1, shape, symbol, rgba(warm, alpha))
  }

  // 4. Light blades fanning out of the burst.
  const blades = [Math.PI * 0.82, Math.PI * 0.95, Math.PI * 1.08]
  context.lineCap = 'round'
  for (let i = 0; i < blades.length; i += 1) {
    const angle = blades[i] ?? Math.PI
    const length = Math.max(8, width * 0.42) * (0.35 + 0.65 * eased) * (1 - i * 0.14)
    const tipX = originX + Math.cos(angle) * length
    const tipY = originY + Math.sin(angle) * length
    context.beginPath()
    context.moveTo(originX, originY)
    context.lineTo(tipX, tipY)
    context.lineWidth = Math.max(0.6, (2.4 - i * 0.45) * fade)
    context.strokeStyle = rgba(warm, 0.85 * fade)
    context.stroke()
  }
}

/**
 * Paint the one-shot nova burst into a cleared overlay canvas. Idle, reduced
 * motion and out-of-window frames stay blank.
 */
export function drawNova(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: EffectDrawState,
): void {
  context.clearRect(0, 0, width, height)
  paintNova(context, width, height, time, state)
}

/**
 * `aurora` — the composition of both layers on one canvas: ambient stardust
 * always paints (its static frame under reduced motion), then the one-shot
 * nova burst overlays while its trigger window is active. Because the two
 * painters share the buffer, stardust is never cleared away by nova.
 */
export function drawAurora(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: EffectDrawState,
): void {
  context.clearRect(0, 0, width, height)
  if (!(width > 0) || !(height > 0)) return
  paintStardust(context, width, height, time, state)
  paintNova(context, width, height, time, state)
}

/** Registered FX layers (default first, all four effects present). */
export const EFFECTS: Record<SliderEffectId, EffectSpec> = {
  none: { id: 'none', animate: false },
  stardust: { id: 'stardust', animate: true, draw: drawStardust },
  nova: { id: 'nova', animate: true, draw: drawNova },
  aurora: { id: 'aurora', animate: true, draw: drawAurora },
}

/** The inert default layer: no painter, no canvas, no rAF. */
export const NONE_EFFECT: EffectSpec = EFFECTS.none

/** Resolve a configured effect id; unknown or not-yet-shipped ids are inert. */
export function resolveEffect(id: string): EffectSpec {
  return (EFFECTS as Record<string, EffectSpec | undefined>)[id] ?? NONE_EFFECT
}

/** Inline geometry of the overlay canvas (spanning the whole zone). */
export const EFFECT_CANVAS_STYLE = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
  zIndex: 3,
  mixBlendMode: 'screen',
} as const
