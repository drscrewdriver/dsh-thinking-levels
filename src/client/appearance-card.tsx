/**
 * 「滑条外观」 settings group: a live preview stage, the three-axis pickers
 * (theme cards / effect chips / thumb rail) and the 「配色与刻度」 group:
 * three level colors (empty = follow theme), the passed-tick style, the
 * model-button ring switch, the particle shape (+ custom glyph) and a
 * palette-only reset. Every control writes through the card's `writeTl` path
 * (optimistic overlay + host persistence); the preview itself is local-only.
 */
import { useEffect, useState } from 'react'
import type { CSSProperties, JSX } from 'react'
import {
  DEFAULT_APPEARANCE, DEFAULT_PALETTE, SLIDER_CONTENT_FX, SLIDER_EFFECTS, SLIDER_PARTICLE_SHAPES,
  SLIDER_THEMES, SLIDER_THUMBS, SLIDER_TICKS, normalizeParticleSymbol, normalizeSliderColor,
} from '../slider-appearance.ts'
import { sliderAppearanceOf } from './effort-slider/appearance.ts'
import { resolveThumb } from './effort-slider/thumbs.ts'
import { SliderPreview } from './preview.tsx'

/** Appearance fields the card may write (three axes + seven palette fields). */
export type SliderAppearanceField =
  | 'sliderTheme' | 'sliderEffect' | 'sliderThumb'
  | 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax'
  | 'sliderTicks' | 'sliderModelRing' | 'sliderParticleShape' | 'sliderParticleSymbol' | 'sliderContentFx'

export interface SliderAppearanceCardProps {
  /** Stored config snapshot (or the card's optimistic overlay). */
  value: unknown
  /** Persist one appearance field through the host settings scope. */
  write: (field: SliderAppearanceField, value: unknown) => void
  /** Optional serialized multi-field writer used by the reset buttons. */
  writeMany?: (entries: readonly { field: SliderAppearanceField; value: unknown }[]) => void | Promise<void>
  /** Disables every picker while the scope is not writable. */
  readonly: boolean
  /** Locale copy thunk. */
  t: (key: string) => string
  /** True inside the standalone appearance drawer: the drawer header already
   *  carries the title/hint separator, so the card omits its own chrome. */
  embedded?: boolean
}

type ColorField = 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax'

const COLOR_ROWS: readonly { field: ColorField; labelKey: string; fallback: string }[] = [
  { field: 'sliderColorStart', labelKey: 'appearance.palette.start', fallback: '#4a84ff' },
  { field: 'sliderColorMid', labelKey: 'appearance.palette.mid', fallback: '#8e6bff' },
  { field: 'sliderColorMax', labelKey: 'appearance.palette.max', fallback: '#ffb347' },
]

/** Fields written by the main 「恢复默认」 button (all ten, in snapshot order). */
export const APPEARANCE_RESET_FIELDS: readonly SliderAppearanceField[] = [
  'sliderTheme', 'sliderEffect', 'sliderThumb',
  'sliderColorStart', 'sliderColorMid', 'sliderColorMax',
  'sliderTicks', 'sliderModelRing', 'sliderParticleShape', 'sliderParticleSymbol', 'sliderContentFx',
]

/** Fields written by 「恢复配色默认」 (the seven palette-facet fields only). */
export const PALETTE_RESET_FIELDS: readonly (keyof typeof DEFAULT_PALETTE)[] = [
  'sliderColorStart', 'sliderColorMid', 'sliderColorMax',
  'sliderTicks', 'sliderModelRing', 'sliderParticleShape', 'sliderParticleSymbol',
]

const sectionStyle: CSSProperties = {
  marginTop: '14px',
  paddingTop: '12px',
  borderTop: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.22))',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}
/** Inside the standalone drawer the header supplies the top chrome already. */
const embeddedSectionStyle: CSSProperties = {
  ...sectionStyle,
  marginTop: 0,
  paddingTop: 0,
  borderTop: 'none',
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
const paletteGroupStyle: CSSProperties = {
  marginTop: '6px',
  paddingTop: '10px',
  borderTop: '1px dashed var(--dsw-alias-border-l2, rgba(127,127,127,0.22))',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}
const colorRowStyle: CSSProperties = { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }
const colorLabelStyle: CSSProperties = {
  minWidth: '92px',
  fontSize: '12px',
  color: 'var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary))',
}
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
const disabledButtonStyle: CSSProperties = { opacity: 0.55, cursor: 'default' }
const textInputStyle: CSSProperties = {
  font: 'inherit',
  fontSize: '12px',
  width: '84px',
  padding: '3px 6px',
  borderRadius: '6px',
  color: 'var(--dsw-alias-label-primary)',
  background: 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))',
  border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.3))',
}
const swatchStyle: CSSProperties = {
  width: '28px',
  height: '22px',
  padding: 0,
  border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.3))',
  borderRadius: '6px',
  background: 'transparent',
  cursor: 'pointer',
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

function eventValue(event: unknown): string {
  const e = event as { target?: { value?: unknown }; currentTarget?: { value?: unknown } } | null
  if (typeof e?.target?.value === 'string') return e.target.value
  if (typeof e?.currentTarget?.value === 'string') return e.currentTarget.value
  return ''
}

/**
 * The slider appearance group (preview + theme/effect/thumb pickers + the
 * palette and ticks group + reset buttons).
 */
export function SliderAppearanceCard({ value, write, writeMany, readonly, t, embedded = false }: SliderAppearanceCardProps): JSX.Element {
  const appearance = sliderAppearanceOf(value)
  const [replayKey, setReplayKey] = useState(0)
  const [hexDraft, setHexDraft] = useState<Record<ColorField, string>>({
    sliderColorStart: appearance.sliderColorStart,
    sliderColorMid: appearance.sliderColorMid,
    sliderColorMax: appearance.sliderColorMax,
  })
  const [symbolDraft, setSymbolDraft] = useState(appearance.sliderParticleSymbol)
  // External changes (optimistic write settle, host snapshot refresh) win over
  // a stale local draft; a partial invalid draft is kept until blur.
  useEffect(() => {
    setHexDraft({
      sliderColorStart: appearance.sliderColorStart,
      sliderColorMid: appearance.sliderColorMid,
      sliderColorMax: appearance.sliderColorMax,
    })
  }, [appearance.sliderColorStart, appearance.sliderColorMid, appearance.sliderColorMax])
  useEffect(() => { setSymbolDraft(appearance.sliderParticleSymbol) }, [appearance.sliderParticleSymbol])
  const thumb = resolveThumb(appearance.sliderThumb, { provider: '', modelId: 'preview', modelName: '' })
  const buttonStyle = (disabled: boolean, extra?: CSSProperties): CSSProperties => ({
    ...smallButtonStyle, ...(extra ?? {}), ...(disabled ? disabledButtonStyle : {}),
  })
  /** Apply a reset: one serialized host batch when the card wires `writeMany`,
   * otherwise (unit/standalone callers) the plain per-field writer. */
  const applyReset = (entries: readonly { field: SliderAppearanceField; value: unknown }[]): void => {
    if (readonly) return
    if (writeMany !== undefined) { void writeMany(entries); return }
    for (const entry of entries) write(entry.field, entry.value)
  }
  const resetPalette = (): void => {
    applyReset(PALETTE_RESET_FIELDS.map((field) => ({ field, value: DEFAULT_PALETTE[field] })))
  }
  return (
    <section data-appearance-card="slider" aria-label={t('appearance.title')} style={embedded ? embeddedSectionStyle : sectionStyle}>
      {!embedded && (
        <div>
          <p style={titleStyle}>{t('appearance.title')}</p>
          <p style={hintStyle}>{t('appearance.hint')}</p>
        </div>
      )}
      <div style={previewRowStyle}>
        <div style={{ flex: '1 1 auto', minWidth: 0 }}>
          <SliderPreview
            theme={appearance.sliderTheme}
            effect={appearance.sliderEffect}
            thumb={thumb}
            appearance={appearance}
            replayKey={replayKey}
            t={t}
          />
        </div>
        <button
          type="button"
          data-appearance-replay=""
          disabled={readonly}
          style={buttonStyle(readonly)}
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
              style={buttonStyle(readonly, optionStyle(selected))}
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
              style={buttonStyle(readonly, optionStyle(selected))}
            >
              {t(`appearance.effect.${effect}`)}
            </button>
          )
        })}
      </div>
      {appearance.sliderTheme === 'neon' && (
        <div data-appearance-content-fx="">
          <p style={groupLabelStyle}>{t('appearance.contentFx.title')}</p>
          <p style={hintStyle}>{t('appearance.contentFx.hint')}</p>
          <div style={cardsStyle}>
            {SLIDER_CONTENT_FX.map((fx) => {
              const selected = appearance.sliderContentFx.includes(fx)
              return (
                <button
                  key={fx}
                  type="button"
                  role="checkbox"
                  aria-checked={selected}
                  data-content-fx-option={fx}
                  disabled={readonly}
                  onClick={() => {
                    if (readonly) return
                    const next = selected
                      ? appearance.sliderContentFx.filter((id) => id !== fx)
                      : [...appearance.sliderContentFx, fx]
                    write('sliderContentFx', SLIDER_CONTENT_FX.filter((id) => next.includes(id)))
                  }}
                  style={buttonStyle(readonly, optionStyle(selected))}
                >
                  {t(`appearance.contentFx.${fx}`)}
                </button>
              )
            })}
          </div>
        </div>
      )}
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
              style={buttonStyle(readonly, optionStyle(selected))}
            >
              {t(`appearance.thumb.${thumbId}`)}
            </button>
          )
        })}
      </div>
      <div data-appearance-palette="" style={paletteGroupStyle}>
        <p style={groupLabelStyle}>{t('appearance.palette')}</p>
        <p style={hintStyle}>{t('appearance.palette.hint')}</p>
        {COLOR_ROWS.map(({ field, labelKey, fallback }) => {
          const stored = appearance[field]
          const draft = hexDraft[field]
          const validDraft = normalizeSliderColor(draft)
          return (
            <div key={field} data-color-row={field} style={colorRowStyle}>
              <span style={colorLabelStyle}>{t(labelKey)}</span>
              <input
                type="color"
                data-color-picker={field}
                aria-label={t(labelKey)}
                value={stored !== '' ? stored : fallback}
                disabled={readonly}
                style={{ ...swatchStyle, ...(readonly ? disabledButtonStyle : {}) }}
                onChange={(event) => {
                  if (readonly) return
                  const next = normalizeSliderColor(eventValue(event))
                  if (next === '') return
                  setHexDraft((cur) => ({ ...cur, [field]: next }))
                  write(field, next)
                }}
              />
              <input
                type="text"
                data-color-text={field}
                aria-label={t(labelKey)}
                placeholder="#rrggbb"
                spellCheck={false}
                maxLength={7}
                value={draft}
                disabled={readonly}
                style={{ ...textInputStyle, ...(readonly ? disabledButtonStyle : {}) }}
                onChange={(event) => {
                  if (readonly) return
                  const raw = eventValue(event)
                  setHexDraft((cur) => ({ ...cur, [field]: raw }))
                  const normalized = normalizeSliderColor(raw.trim())
                  if (raw.trim() === '') write(field, '')
                  else if (normalized !== '' && normalized === raw.trim().toLowerCase()) write(field, normalized)
                }}
                onBlur={() => {
                  if (normalizeSliderColor(draft) === '') setHexDraft((cur) => ({ ...cur, [field]: stored }))
                }}
              />
              <button
                type="button"
                data-color-clear={field}
                disabled={readonly}
                style={buttonStyle(readonly)}
                onClick={() => {
                  if (readonly) return
                  setHexDraft((cur) => ({ ...cur, [field]: '' }))
                  write(field, '')
                }}
              >
                {t('appearance.palette.follow')}
              </button>
              {draft.trim() !== '' && validDraft === '' && <span style={hintStyle}>{t('appearance.palette.invalid')}</span>}
            </div>
          )
        })}
        <p style={groupLabelStyle}>{t('appearance.ticks')}</p>
        <div role="radiogroup" aria-label={t('appearance.ticks')} data-appearance-ticks="" style={cardsStyle}>
          {SLIDER_TICKS.map((tick) => {
            const selected = appearance.sliderTicks === tick
            return (
              <button
                key={tick}
                type="button"
                role="radio"
                aria-checked={selected}
                data-tick-option={tick}
                disabled={readonly}
                onClick={() => { if (!readonly) write('sliderTicks', tick) }}
                style={buttonStyle(readonly, optionStyle(selected))}
              >
                {t(`appearance.tick.${tick}`)}
              </button>
            )
          })}
        </div>
        <div style={cardsStyle}>
          <button
            type="button"
            role="switch"
            aria-checked={appearance.sliderModelRing}
            data-model-ring-toggle=""
            disabled={readonly}
            onClick={() => { if (!readonly) write('sliderModelRing', !appearance.sliderModelRing) }}
            style={buttonStyle(readonly, optionStyle(appearance.sliderModelRing))}
          >
            {t('appearance.ring')}
          </button>
        </div>
        <p style={groupLabelStyle}>{t('appearance.shapes')}</p>
        <div role="radiogroup" aria-label={t('appearance.shapes')} data-appearance-shapes="" style={cardsStyle}>
          {SLIDER_PARTICLE_SHAPES.map((shape) => {
            const selected = appearance.sliderParticleShape === shape
            return (
              <button
                key={shape}
                type="button"
                role="radio"
                aria-checked={selected}
                data-particle-shape-option={shape}
                disabled={readonly}
                onClick={() => { if (!readonly) write('sliderParticleShape', shape) }}
                style={buttonStyle(readonly, optionStyle(selected))}
              >
                {t(`appearance.shape.${shape}`)}
              </button>
            )
          })}
        </div>
        <div data-particle-symbol-row="" style={colorRowStyle}>
          <span style={colorLabelStyle}>{t('appearance.symbol')}</span>
          <input
            type="text"
            data-particle-symbol=""
            aria-label={t('appearance.symbol')}
            maxLength={8}
            value={symbolDraft}
            disabled={readonly}
            style={{ ...textInputStyle, width: '44px', textAlign: 'center', ...(readonly ? disabledButtonStyle : {}) }}
            onChange={(event) => {
              if (readonly) return
              const raw = eventValue(event)
              setSymbolDraft(raw)
              if (raw.trim() !== '') write('sliderParticleSymbol', normalizeParticleSymbol(raw))
            }}
            onBlur={() => {
              if (readonly) return
              if (symbolDraft.trim() === '') {
                setSymbolDraft(DEFAULT_PALETTE.sliderParticleSymbol)
                write('sliderParticleSymbol', DEFAULT_PALETTE.sliderParticleSymbol)
              } else {
                setSymbolDraft(normalizeParticleSymbol(symbolDraft))
              }
            }}
          />
        </div>
        <div>
          <button
            type="button"
            data-palette-reset=""
            disabled={readonly}
            style={buttonStyle(readonly)}
            onClick={resetPalette}
          >
            {t('appearance.palette.reset')}
          </button>
        </div>
      </div>
      <div>
        <button
          type="button"
          data-appearance-reset=""
          disabled={readonly}
          style={buttonStyle(readonly)}
          onClick={() => {
            applyReset(APPEARANCE_RESET_FIELDS.map((field) => ({ field, value: DEFAULT_APPEARANCE[field] })))
          }}
        >
          {t('appearance.reset')}
        </button>
      </div>
    </section>
  )
}

export default SliderAppearanceCard
