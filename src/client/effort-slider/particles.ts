/**
 * Particle silhouettes shared by theme painters and effect layers.
 *
 * `circle` is the default and keeps the legacy drawing path of every caller
 * (so the stock look stays pixel-identical). The other three shapes —
 * `diamond`, `star4` and `custom` (the configured single glyph drawn with
 * `fillText`) — are opt-in silhouettes for the same particle positions.
 */
import { normalizeParticleSymbol, type SliderParticleShapeId } from '../../slider-appearance.ts'

/** Optional particle look carried on live draw state. */
export interface ParticleLook {
  particleShape?: SliderParticleShapeId
  particleSymbol?: string
}

/** Shape id with the stock fallback. */
export function particleShapeOf(look: ParticleLook | null | undefined): SliderParticleShapeId {
  return look?.particleShape ?? 'circle'
}

/** First non-whitespace glyph of the custom particle symbol (or ✦). */
export function particleSymbolOf(look: ParticleLook | null | undefined): string {
  return normalizeParticleSymbol(look?.particleSymbol)
}

/**
 * Paint one particle of the requested silhouette at `(x, y)` with `radius`.
 * `circle` uses the original `arc` path. `diamond` is a rhombus, `star4` a
 * four-point star, and `custom` draws the configured glyph centered on the
 * point via `fillText`. The caller owns clearing and any surrounding state.
 */
export function fillParticle(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  shape: SliderParticleShapeId,
  symbol: string | undefined,
  color: string,
): void {
  if (shape === 'custom') {
    const r = Math.max(0.5, radius)
    context.fillStyle = color
    context.font = `${Math.max(6, Math.round(r * 2))}px ui-sans-serif, system-ui, sans-serif`
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(normalizeParticleSymbol(symbol), x, y)
    return
  }
  context.beginPath()
  if (shape === 'diamond') {
    const r = Math.max(0.5, radius * 1.25)
    context.moveTo(x, y - r)
    context.lineTo(x + r, y)
    context.lineTo(x, y + r)
    context.lineTo(x - r, y)
    context.closePath()
  } else if (shape === 'star4') {
    const outer = Math.max(0.6, radius * 1.7)
    const inner = outer * 0.28
    context.moveTo(x, y - outer)
    context.lineTo(x + inner, y - inner)
    context.lineTo(x + outer, y)
    context.lineTo(x + inner, y + inner)
    context.lineTo(x, y + outer)
    context.lineTo(x - inner, y + inner)
    context.lineTo(x - outer, y)
    context.lineTo(x - inner, y - inner)
    context.closePath()
  } else {
    context.arc(x, y, radius, 0, Math.PI * 2)
  }
  context.fillStyle = color
  context.fill()
}
