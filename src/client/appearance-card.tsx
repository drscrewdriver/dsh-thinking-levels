/**
 * 「滑条外观」 settings group: a live preview stage plus the appearance
 * pickers: the four track-theme cards, the four effect chips and the thumb
 * rail (auto / block / ten explicit runners) plus reset.
 *
 * Every control writes through the card's `writeTl` path (optimistic overlay
 * + host persistence). The preview itself is local-only: dragging it only
 * moves the stage's own value.
 */
import { useState } from 'react'
import type { CSSProperties, JSX } from 'react'
import { DEFAULT_APPEARANCE, SLIDER_EFFECTS, SLIDER_THEMES, SLIDER_THUMBS } from '../slider-appearance.ts'
import { sliderAppearanceOf } from './effort-slider/appearance.ts'
import { resolveThumb } from './effort-slider/thumbs.ts'
import { SliderPreview } from './preview.tsx'

/** Appearance fields the card may write. */
export type SliderAppearanceField = 'sliderTheme' | 'sliderEffect' | 'sliderThumb'

export interface SliderAppearanceCardProps {
  /** Stored config snapshot (or the card's optimistic overlay). */
  value: unknown
  /** Persist one appearance field through the host settings scope. */
  write: (field: SliderAppearanceField, value: unknown) => void
  /** Disables every picker while the scope is not writable. */
  readonly: boolean
  /** Locale copy thunk. */
  t: (key: string) => string
}

const sectionStyle: CSSProperties = {
  marginTop: '14px',
  paddingTop: '12px',
  borderTop: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.22))',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}
const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: '13px',
  fontWeight: 600,
  color: 'var(--dsw-alias-label-primary)',
}
const hintStyle: CSSProperties = {
  margin: 0,
  fontSize: '12px',
  lineHeight: '18px',
  color: 'var(--dsw-alias-label-tertiary)',
}
const groupLabelStyle: CSSProperties = {
  margin: '2px 0 0',
  fontSize: '12px',
  fontWeight: 600,
  color: 'var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary))',
}
const previewRowStyle: CSSProperties = { display: 'flex', alignItems: 'center', gap: '8px' }
const cardsStyle: CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: '8px' }
const smallButtonStyle: CSSProperties = {
  font: 'inherit',
  fontSize: '12px',
  padding: '4px 10px',
  borderRadius: '8px',
  cursor: 'pointer',
  color: 'var(--dsw-alias-label-primary)',
  background: 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))',
  border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.3))',
}
const optionStyle = (selected: boolean): CSSProperties => ({
  ...smallButtonStyle,
  borderColor: selected
    ? 'var(--dsw-alias-state-business-primary, #4a84ff)'
    : 'var(--dsw-alias-border-l2, rgba(127,127,127,0.3))',
  background: selected
    ? 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #4a84ff) 14%, transparent)'
    : 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))',
  fontWeight: selected ? 600 : 400,
})

/**
 * The slider appearance group (preview + theme cards + reset).
 */
export function SliderAppearanceCard({ value, write, readonly, t }: SliderAppearanceCardProps): JSX.Element {
  const appearance = sliderAppearanceOf(value)
  const [replayKey, setReplayKey] = useState(0)
  const thumb = resolveThumb(appearance.sliderThumb, { provider: '', modelId: 'preview', modelName: '' })
  return (
    <section data-appearance-card="slider" aria-label={t('appearance.title')} style={sectionStyle}>
      <div>
        <p style={titleStyle}>{t('appearance.title')}</p>
        <p style={hintStyle}>{t('appearance.hint')}</p>
      </div>
      <div style={previewRowStyle}>
        <div style={{ flex: '1 1 auto', minWidth: 0 }}>
          <SliderPreview
            theme={appearance.sliderTheme}
            effect={appearance.sliderEffect}
            thumb={thumb}
            replayKey={replayKey}
            t={t}
          />
        </div>
        <button
          type="button"
          data-appearance-replay=""
          disabled={readonly}
          style={{ ...smallButtonStyle, opacity: readonly ? 0.55 : 1, cursor: readonly ? 'default' : 'pointer' }}
          onClick={() => { if (!readonly) setReplayKey(key => key + 1) }}
        >
          {t('appearance.replay')}
        </button>
      </div>
      <p style={groupLabelStyle}>{t('appearance.themes')}</p>
      <div role="radiogroup" aria-label={t('appearance.themes')} style={cardsStyle}>
        {SLIDER_THEMES.map((theme) => {
          const selected = appearance.sliderTheme === theme
          return (
            <button
              key={theme}
              type="button"
              role="radio"
              aria-checked={selected}
              data-theme-card={theme}
              disabled={readonly}
              onClick={() => { if (!readonly) write('sliderTheme', theme) }}
              style={{ ...optionStyle(selected), cursor: readonly ? 'default' : 'pointer', opacity: readonly ? 0.55 : 1 }}
            >
              {t(`appearance.theme.${theme}`)}
            </button>
          )
        })}
      </div>
      <p style={groupLabelStyle}>{t('appearance.effects')}</p>
      <div role="radiogroup" aria-label={t('appearance.effects')} data-appearance-effects="" style={cardsStyle}>
        {SLIDER_EFFECTS.map((effect) => {
          const selected = appearance.sliderEffect === effect
          return (
            <button
              key={effect}
              type="button"
              role="radio"
              aria-checked={selected}
              data-effect={effect}
              disabled={readonly}
              onClick={() => { if (!readonly) write('sliderEffect', effect) }}
              style={{ ...optionStyle(selected), cursor: readonly ? 'default' : 'pointer', opacity: readonly ? 0.55 : 1 }}
            >
              {t(`appearance.effect.${effect}`)}
            </button>
          )
        })}
      </div>
      <p style={groupLabelStyle}>{t('appearance.thumbs')}</p>
      <div role="radiogroup" aria-label={t('appearance.thumbs')} data-appearance-thumbs="" style={cardsStyle}>
        {SLIDER_THUMBS.map((thumbId) => {
          const selected = appearance.sliderThumb === thumbId
          return (
            <button
              key={thumbId}
              type="button"
              role="radio"
              aria-checked={selected}
              data-thumb={thumbId}
              disabled={readonly}
              onClick={() => { if (!readonly) write('sliderThumb', thumbId) }}
              style={{ ...optionStyle(selected), cursor: readonly ? 'default' : 'pointer', opacity: readonly ? 0.55 : 1 }}
            >
              {t(`appearance.thumb.${thumbId}`)}
            </button>
          )
        })}
      </div>
      <div>
        <button
          type="button"
          data-appearance-reset=""
          disabled={readonly}
          style={{ ...smallButtonStyle, opacity: readonly ? 0.55 : 1, cursor: readonly ? 'default' : 'pointer' }}
          onClick={() => {
            if (readonly) return
            write('sliderTheme', DEFAULT_APPEARANCE.sliderTheme)
            write('sliderEffect', DEFAULT_APPEARANCE.sliderEffect)
            write('sliderThumb', DEFAULT_APPEARANCE.sliderThumb)
          }}
        >
          {t('appearance.reset')}
        </button>
      </div>
    </section>
  )
}

export default SliderAppearanceCard
