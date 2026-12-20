/**
 * Segment slider for one model line's reasoning effort (the 改造 of the retired
 * per-line `<select>`). Moved into `effort-slider/` with the geometry helpers
 * and the default `radiation` theme extracted; behavior is unchanged.
 *
 * Interaction follows the approved dsh-reasoning-effort visual spec: the thumb
 * follows the pointer CONTINUOUSLY and snaps to a stop on release (one
 * `directory.select` per gesture), the plain thumb is pure white in every
 * theme, the full thumb stays visible at both track endpoints, and
 * reduced-motion freezes motion. Deviations requested for this plugin: the
 * stop count adapts to the model's advertised efforts (not a fixed triple),
 * `auto` is pinned leftmost (see `orderEffortsForSlider`), and the whale-girl
 * thumb is resolved by the appearance config: a family runner strip or the
 * pure-geometry block fallback (`data-thumb`).
 *
 * The track is drawn by a theme from `./themes/` (default: the procedural
 * radiation canvas). Inline styling only (no CSS modules in the client
 * bundle); each theme stylesheet is injected once into `document.head` under a
 * plugin-prefixed id. All math is defensive: a render throw here would
 * abdicate the whole model-seat entry back to the shipped selector.
 */
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, JSX, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { nearestEffortStopIndex } from '../../thinking-level.ts'
import {
  GIRL_B, GIRL_CLASS, KNOB, KNOB_CLASS, LABEL_H, PAD_KNOB, PAD_MASCOT, RUN_CLASS,
  TRACK_B, TRACK_H, ZONE_CLASS, ZONE_H, at, labelBottom,
} from './geometry.ts'
import { ensureRunnerStyle, RUNNERS } from './runners/index.ts'
import type { RunnerSprite } from './runners/index.ts'
import { ensureThemeStyle, resolveTheme } from './themes/index.ts'
import { EFFECT_CANVAS_STYLE, NOVA_DURATION_MS, resolveEffect } from './effects.ts'
import type { EffectDrawState } from './effects.ts'
import type { ThumbSpec } from './thumbs.ts'
import type { SliderAppearance, SliderEffectId, SliderThemeId } from '../../slider-appearance.ts'
import { DEFAULT_CONTENT_FX, normalizeAppearance, paletteColorAt, resolveSliderPalette } from '../../slider-appearance.ts'

/** One ordered stop of the track (already run through `orderEffortsForSlider`). */
export interface EffortStop {
  id: string
  name: string
}

export interface EffortSliderProps {
  /** Ordered left → right; `auto` first, unknown wire values last. */
  stops: readonly EffortStop[]
  /** The line's effective effort (current selection, else the model default). */
  value: string | undefined
  /** Thumb to draw: a family runner strip or the block fallback. */
  thumb: ThumbSpec
  /** Track theme id (default: the procedural radiation canvas). */
  theme?: SliderThemeId
  /** Opt-in overlay effect id (default: none — no canvas, no rAF). */
  effect?: SliderEffectId
  /**
   * Keep the theme animation running while idle (the settings preview stage).
   * The real composer slider leaves this off: it draws one static frame at rest
   * and only animates while the user drags the thumb.
   */
  ambient?: boolean
  /** Full appearance snapshot (theme/effect/thumb + opt-in palette facet). */
  appearance?: SliderAppearance
  /** Frozen while a route write is in flight. */
  disabled: boolean
  /** Commit the picked stop id (once per gesture / keypress). */
  onCommit: (id: string) => void
  /** Locale copy thunk. */
  t: (key: string) => string
}

/* ── inline styles (positioning only; looks live in the injected sheet) ─── */

const zoneStyle: CSSProperties = {
  position: 'relative',
  flex: '1 1 auto',
  minWidth: '100px',
  height: `${ZONE_H}px`,
  // Contain the screen-blended canvas/flare layers: they must blend with the
  // track only, never with sibling model rows, and the zone must not lose the
  // stacking race against neighboring popup content.
  isolation: 'isolate',
  zIndex: 1,
  touchAction: 'none',
  userSelect: 'none',
  WebkitUserSelect: 'none',
}

const zoneDisabledStyle: CSSProperties = { ...zoneStyle, opacity: 0.55, cursor: 'default' }
const zoneActiveStyle: CSSProperties = { ...zoneStyle, cursor: 'pointer' }

/** Inline geometry/background of one runner strip; its animation lives in the runner stylesheet. */
const runnerStyle = (runner: RunnerSprite): CSSProperties => ({
  position: 'absolute',
  width: `${runner.frameW / 2}px`,
  height: `${runner.frameH / 2}px`,
  backgroundImage: `url(${runner.src})`,
  backgroundSize: `${(runner.frameW * runner.frames) / 2}px ${runner.frameH / 2}px`,
  backgroundRepeat: 'no-repeat',
  transform: 'translateX(-50%)',
  pointerEvents: 'none',
})

const knobStyle: CSSProperties = {
  position: 'absolute',
  width: `${KNOB}px`,
  height: `${KNOB}px`,
  transform: 'translateX(-50%)',
  pointerEvents: 'none',
  boxSizing: 'border-box',
}

const labelStyle: CSSProperties = {
  position: 'absolute',
  bottom: '0',
  height: `${LABEL_H}px`,
  lineHeight: `${LABEL_H}px`,
  fontSize: '10px',
  color: 'var(--dsw-alias-label-tertiary)',
  whiteSpace: 'nowrap',
  transform: 'translateX(-50%)',
  pointerEvents: 'none',
}

const labelActiveStyle: CSSProperties = {
  ...labelStyle,
  color: 'var(--dsw-alias-state-business-primary)',
  fontWeight: 600,
}

/**
 * The effort slider for one model line. Renders `null` for an empty stop list —
 * a thrown render would abdicate the whole model-seat entry.
 */
export function EffortSlider({ stops, value, thumb, theme: themeId = 'radiation', effect: effectId = 'none', ambient = false, appearance, disabled, onCommit, t }: EffortSliderProps): JSX.Element | null {
  const [dragPos, setDragPos] = useState<number | null>(null)
  // Mirror for the pointer handlers: React state can lag one native event, which
  // would make a fast down→move→up gesture drop frames (or the release no-op).
  const dragRef = useRef<number | null>(null)
  const [keyIndex, setKeyIndex] = useState<number | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const effectCanvasRef = useRef<HTMLCanvasElement>(null)
  // Live FX state for the canvas loop, immune to stale handler closures.
  const fxRef = useRef<EffectDrawState>({
    fraction: 0, index: 0, count: 0, top: false, dragging: false, reducedMotion: false, novaBurstAt: null, palette: null,
    particleShape: 'circle', particleSymbol: '✦', contentFx: [...DEFAULT_CONTENT_FX],
  })
  // One-shot nova trigger: armed only after the slider has been seen below the
  // top stop, so mounting a menu that already sits on the top stop stays inert.
  const novaRef = useRef<{ armed: boolean; lastTop: boolean | null; burstAt: number | null }>({
    armed: false, lastTop: null, burstAt: null,
  })
  // Set by the canvas effect; one static frame per render under reduced motion.
  const redrawRef = useRef<(() => void) | null>(null)
  const effectRedrawRef = useRef<(() => void) | null>(null)
  const theme = resolveTheme(themeId)
  const effectSpec = resolveEffect(effectId)
  const appearanceValue = normalizeAppearance(appearance)
  const palette = resolveSliderPalette(theme.palette, appearanceValue)
  const Track = theme.Track
  const draggingNow = dragPos !== null
  // Ambient motion is opt-in: the settings preview stage always animates, a
  // theme may declare `ambient` (neon does — its selected content layers are
  // part of the look) and only while at least one inner layer is selected, and
  // any slider animates while dragged. The default radiation/effect=none
  // composer slider stays on one still frame.
  const themeAmbient = theme.ambient === true && theme.draw !== undefined && theme.animate
    && (theme.id !== 'neon' || appearanceValue.sliderContentFx.length > 0)
  const motionLive = ambient || draggingNow || themeAmbient

  useEffect(() => {
    redrawRef.current?.()
    effectRedrawRef.current?.()
  })

  /**
   * The single shared animation loop: it drives the track canvas and, when
   * active, the overlay effect canvas with one rAF per tick (or static single
   * frames under reduced motion). dpr-aware sizes are recomputed on resize;
   * theme changes redraw. Everything dies with the effect (the editor row
   * unmount). Mounted before the empty-stops early return: hooks must run
   * unconditionally (with no stops the canvases never render).
   */
  useEffect(() => {
    type Layer = {
      canvas: HTMLCanvasElement
      context: CanvasRenderingContext2D
      draw: NonNullable<typeof theme.draw>
      width: number
      height: number
    }
    const layers: Layer[] = []
    const themeCanvas = canvasRef.current
    if (themeCanvas !== null && theme.draw !== undefined) {
      const context = themeCanvas.getContext('2d')
      if (context !== null) layers.push({ canvas: themeCanvas, context, draw: theme.draw, width: 1, height: 1 })
    }
    const effectCanvas = effectCanvasRef.current
    if (effectCanvas !== null && effectSpec.draw !== undefined) {
      const context = effectCanvas.getContext('2d')
      if (context !== null) layers.push({ canvas: effectCanvas, context, draw: effectSpec.draw, width: 1, height: 1 })
    }
    if (layers.length === 0) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const resize = (layer: Layer): void => {
      const bounds = layer.canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      layer.width = Math.max(1, bounds.width)
      layer.height = Math.max(1, bounds.height)
      layer.canvas.width = Math.max(1, Math.round(layer.width * ratio))
      layer.canvas.height = Math.max(1, Math.round(layer.height * ratio))
      layer.context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    const drawLayer = (layer: Layer, time: number): void => {
      layer.draw(layer.context, layer.width, layer.height, time, { ...fxRef.current, reducedMotion: reducedMotion.matches })
    }
    const draw = (time = performance.now()): void => {
      for (const layer of layers) drawLayer(layer, time)
    }
    const loop = (time: number): void => {
      draw(time)
      const burst = novaRef.current.burstAt
      const burstAlive = burst !== null && time - burst < NOVA_DURATION_MS
      if (ambient || draggingNow || themeAmbient || burstAlive) frame = window.requestAnimationFrame(loop)
    }
    const redraw = (): void => {
      draw()
    }
    const resizeObserver = new ResizeObserver(() => {
      for (const layer of layers) resize(layer)
      draw()
    })
    const themeObserver = new MutationObserver(() => draw())
    for (const layer of layers) {
      resizeObserver.observe(layer.canvas)
      resize(layer)
    }
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
    redrawRef.current = redraw
    effectRedrawRef.current = redraw
    draw()
    const themeAnimates = theme.draw !== undefined && theme.animate
    const effectAnimates = effectSpec.draw !== undefined && effectSpec.animate
    const burst = novaRef.current.burstAt
    const burstPending = burst !== null && performance.now() - burst < NOVA_DURATION_MS
    if (!reducedMotion.matches && (themeAnimates || effectAnimates) && (motionLive || burstPending)) frame = window.requestAnimationFrame(loop)
    return () => {
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      themeObserver.disconnect()
      redrawRef.current = null
      effectRedrawRef.current = null
    }
  }, [theme, effectSpec, ambient, draggingNow, value])

  if (stops.length === 0) return null
  ensureThemeStyle(theme)
  const runner = thumb.kind === 'runner' ? RUNNERS[thumb.id] : undefined
  if (thumb.kind === 'runner') ensureRunnerStyle(thumb.id)

  const pad = runner !== undefined ? PAD_MASCOT : PAD_KNOB
  const count = stops.length
  const indexOf = (fraction: number): number =>
    count <= 1 ? 0 : Math.min(count - 1, Math.max(0, Math.round(fraction * (count - 1))))
  const fractionOf = (index: number): number => (count <= 1 ? 0 : index / (count - 1))

  const committedIndex = nearestEffortStopIndex(stops, value)
  const shownFraction = dragPos ?? fractionOf(keyIndex ?? committedIndex)
  const shownIndex = indexOf(shownFraction)
  const dragging = dragPos !== null
  const top = shownIndex === count - 1
  const prefersReduced = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const nova = novaRef.current
  if (top && nova.armed && nova.lastTop === false) {
    nova.armed = false
    if (!prefersReduced) nova.burstAt = performance.now()
  }
  if (!top) {
    nova.armed = true
    nova.burstAt = null
  }
  nova.lastTop = top
  const novaBurst = nova.burstAt !== null && !prefersReduced && performance.now() - nova.burstAt < NOVA_DURATION_MS
  fxRef.current = {
    fraction: shownFraction,
    index: shownIndex,
    count,
    top,
    dragging,
    reducedMotion: fxRef.current.reducedMotion,
    novaBurstAt: nova.burstAt,
    palette: palette ?? null,
    particleShape: appearanceValue.sliderParticleShape,
    particleSymbol: appearanceValue.sliderParticleSymbol,
    contentFx: appearanceValue.sliderContentFx,
  }
  const paletteCurrent = palette === null ? undefined : paletteColorAt(palette, shownFraction)
  const paletteStyle = (palette === null
    ? {}
    : {
        '--dsh-tl-color-start': palette.start,
        '--dsh-tl-color-mid': palette.mid,
        '--dsh-tl-color-max': palette.max,
        '--dsh-tl-color-current': paletteCurrent,
      }) as CSSProperties

  /** Pointer → 0..1 fraction within the padded rail of the zone's box. */
  const fractionFromEvent = (event: ReactPointerEvent<HTMLDivElement>): number => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 2 * pad) return 0
    return clamp01((event.clientX - rect.left - pad) / (rect.width - 2 * pad))
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (disabled) return
    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    const fraction = fractionFromEvent(event)
    dragRef.current = fraction
    setDragPos(fraction)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (disabled || dragRef.current === null) return
    event.stopPropagation()
    const fraction = fractionFromEvent(event)
    dragRef.current = fraction
    setDragPos(fraction)
  }

  const settle = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (disabled || dragRef.current === null) return
    event.stopPropagation()
    const index = indexOf(dragRef.current)
    dragRef.current = null
    setDragPos(null)
    const id = stops[index]?.id
    if (id !== undefined && id !== value) onCommit(id)
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    if (disabled) return
    const current = keyIndex ?? committedIndex
    let next: number | undefined
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(0, current - 1)
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(count - 1, current + 1)
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = count - 1
    else return
    event.preventDefault()
    event.stopPropagation()
    setKeyIndex(next)
  }

  const onKeyUp = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    if (disabled || keyIndex === null) return
    const moved = event.key === 'ArrowLeft' || event.key === 'ArrowRight'
      || event.key === 'ArrowUp' || event.key === 'ArrowDown'
      || event.key === 'Home' || event.key === 'End'
    event.stopPropagation()
    if (!moved) return
    const id = stops[keyIndex]?.id
    setKeyIndex(null)
    if (id !== undefined && id !== value) onCommit(id)
  }

  return (
    <div
      role="slider"
      className={ZONE_CLASS}
      data-theme={theme.id}
      data-effect={effectSpec.id}
      data-motion={motionLive ? 'live' : 'static'}
      data-palette={palette === null ? 'theme' : 'custom'}
      data-ticks={appearanceValue.sliderTicks}
      data-particle-shape={appearanceValue.sliderParticleShape}
      data-content-fx={appearanceValue.sliderContentFx.length > 0 ? appearanceValue.sliderContentFx.join(' ') : 'none'}
      data-nova-armed={nova.armed ? '1' : '0'}
      data-nova-burst={novaBurst ? '1' : '0'}
      data-thumb={thumb.kind === 'runner' ? thumb.id : 'block'}
      tabIndex={disabled ? -1 : 0}
      aria-label={t('input.effort.title')}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={shownIndex}
      aria-valuetext={stops[shownIndex]?.name ?? stops[committedIndex]?.id ?? ''}
      data-drag={dragging ? '1' : '0'}
      data-top={shownIndex === count - 1 ? '1' : '0'}
      style={{ ...(disabled ? zoneDisabledStyle : zoneActiveStyle), ...paletteStyle }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={settle}
      onPointerCancel={settle}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
    >
      <Track
        stops={stops}
        fraction={shownFraction}
        shownIndex={shownIndex}
        count={count}
        dragging={dragging}
        pad={pad}
        canvasRef={canvasRef}
        palette={palette}
        ticks={appearanceValue.sliderTicks}
        particleShape={appearanceValue.sliderParticleShape}
        particleSymbol={appearanceValue.sliderParticleSymbol}
      />
      {effectSpec.draw !== undefined && effectSpec.id !== 'none' && (
        <canvas
          ref={effectCanvasRef}
          data-effect-layer={effectSpec.id}
          style={EFFECT_CANVAS_STYLE}
        />
      )}
      {runner !== undefined && thumb.kind === 'runner'
        ? (
          <div
            className={`${RUN_CLASS} ${GIRL_CLASS} dsh-tl-runner-${thumb.id}`}
            style={{ ...runnerStyle(runner), left: at(shownFraction, pad), bottom: `${GIRL_B}px` }}
          />
        )
        : (
          <div
            className={KNOB_CLASS}
            style={{
              ...knobStyle,
              borderRadius: '8px',
              left: at(shownFraction, pad),
              bottom: `${TRACK_B + TRACK_H / 2 - KNOB / 2}px`,
            }}
          />
        )}
      {count <= 6 && stops.map((stop, index) => {
        const active = index === shownIndex
        let labelStyleFor: CSSProperties = active ? labelActiveStyle : labelStyle
        if (palette !== null) {
          const off = stop.id.toLowerCase() === 'off' || stop.name.toLowerCase() === 'off'
          if (off) {
            // Off keeps the host's own label colors even under a custom palette.
            labelStyleFor = active ? { ...labelActiveStyle, color: 'var(--dsw-alias-label-primary)' } : labelStyle
          } else {
            labelStyleFor = active
              ? { ...labelActiveStyle, color: 'var(--dsh-tl-color-current)' }
              : { ...labelStyle, color: 'var(--dsh-tl-color-current)', opacity: 0.72 }
          }
        }
        return (
          <div
            key={stop.id}
            data-label-stop={stop.id}
            style={{ ...labelStyleFor, bottom: `${labelBottom(index)}px`, left: at(fractionOf(index), pad) }}
          >
            {stop.name}
          </div>
        )
      })}
    </div>
  )
}

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

export default EffortSlider
