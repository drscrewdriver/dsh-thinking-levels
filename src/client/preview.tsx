/**
 * Live preview stage for the slider appearance controls: a sample effort
 * slider driven only by local state. Dragging it never calls the host write
 * path — `onCommit` is just React `setState` here — so the settings card can
 * explore themes / effects / thumbs without persisting anything.
 */
import { useState } from 'react'
import type { CSSProperties, JSX } from 'react'
import { EffortSlider } from './effort-slider/index.tsx'
import type { ThumbSpec } from './effort-slider/thumbs.ts'
import type { SliderAppearance, SliderEffectId, SliderThemeId } from '../slider-appearance.ts'

/** Sample stops shown on the preview stage (fixed, never host values). */
export const PREVIEW_STOPS = [
  { id: 'off', name: 'Off' },
  { id: 'low', name: 'Low' },
  { id: 'high', name: 'High' },
  { id: 'max', name: 'Max' },
] as const

/** Initial local selection of the preview slider. */
export const PREVIEW_INITIAL_VALUE = 'high'

export interface SliderPreviewProps {
  /** Track theme rendered by the preview. */
  theme?: SliderThemeId
  /** Overlay effect rendered by the preview. */
  effect?: SliderEffectId
  /** Thumb strip or block fallback rendered by the preview. */
  thumb?: ThumbSpec
  /** Full appearance snapshot (palette / ticks / particle shape for the live stage). */
  appearance?: SliderAppearance
  /** Bump to remount the slider (replay its entrance animations). */
  replayKey?: number
  /** Locale copy thunk. */
  t: (key: string) => string
}

const stageStyle: CSSProperties = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  minHeight: '74px',
  padding: '8px 14px',
  borderRadius: '10px',
  border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.28))',
  background: 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.06))',
}

/**
 * Preview stage for the slider appearance group. `data-preview` marks the
 * stage; `data-preview-replay` exposes the current replay generation.
 */
export function SliderPreview({
  theme = 'radiation',
  effect = 'none',
  thumb = { kind: 'block' },
  appearance,
  replayKey = 0,
  t,
}: SliderPreviewProps): JSX.Element {
  const [value, setValue] = useState<string>(PREVIEW_INITIAL_VALUE)
  return (
    <div
      data-preview="slider"
      data-preview-replay={replayKey}
      data-preview-value={value}
      style={stageStyle}
    >
      <EffortSlider
        key={replayKey}
        stops={PREVIEW_STOPS}
        value={value}
        theme={theme}
        effect={effect}
        ambient
        thumb={thumb}
        appearance={appearance}
        disabled={false}
        onCommit={setValue}
        t={t}
      />
    </div>
  )
}

export default SliderPreview
