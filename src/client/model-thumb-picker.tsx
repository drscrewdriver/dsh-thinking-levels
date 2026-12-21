/**
 * Per-model slider-thumb picker, rendered inside one model line's effort
 * editor. The select picks `auto` (follow the global default / family match),
 * the block fallback, or one of the ten runner strips; DeepSeek-family lines
 * additionally get a two-state segmented switch between the original whale
 * girl and the winter whale girl.
 *
 * Purely presentational: the panel owns the optimistic override map and the
 * host write.
 */
import type { CSSProperties, JSX } from 'react'
import { DEEPSEEK_THUMB_STATES, RUNNER_IDS, type SliderThumbId } from '../slider-appearance.ts'
import type { ThumbSpec } from './effort-slider/thumbs.ts'

export interface ModelThumbPickerProps {
  /** The thumb this line currently resolves to (override → global mode → family). */
  effectiveThumb: ThumbSpec
  /** This line's own stored override, if any. */
  override: SliderThumbId | undefined
  /** True for DeepSeek-family lines: show the original/winter two-state switch. */
  isDeepseek: boolean
  /** Disable both controls (read-only source, busy write, or no settings scope). */
  disabled: boolean
  /** Write an override for this line; `null` clears it (auto). */
  onPick: (thumb: SliderThumbId | null) => void
  /** Locale copy thunk. */
  t: (key: string) => string
}

const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '6px',
  marginTop: '6px',
  fontSize: '11px',
}

const labelStyle: CSSProperties = {
  color: 'var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary))',
}

const selectStyle: CSSProperties = {
  font: 'inherit',
  fontSize: '11px',
  padding: '2px 6px',
  borderRadius: '6px',
  color: 'var(--dsw-alias-label-primary)',
  background: 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))',
  border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.3))',
}

const whaleGroupStyle: CSSProperties = { display: 'inline-flex', gap: '4px' }

const whaleButtonStyle = (active: boolean): CSSProperties => ({
  font: 'inherit',
  fontSize: '11px',
  padding: '2px 8px',
  borderRadius: '999px',
  cursor: 'pointer',
  color: 'var(--dsw-alias-label-primary)',
  fontWeight: active ? 600 : 400,
  borderColor: active
    ? 'var(--dsw-alias-state-business-primary, #4a84ff)'
    : 'var(--dsw-alias-border-l2, rgba(127,127,127,0.3))',
  borderStyle: 'solid',
  borderWidth: '1px',
  background: active
    ? 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #4a84ff) 14%, transparent)'
    : 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))',
})

export function ModelThumbPicker({
  effectiveThumb, override, isDeepseek, disabled, onPick, t,
}: ModelThumbPickerProps): JSX.Element {
  const activeWhale = effectiveThumb.kind === 'runner' ? effectiveThumb.id : undefined
  return (
    <div data-model-thumb-picker="" style={rowStyle} onClick={event => event.stopPropagation()}>
      <span style={labelStyle}>{t('model.thumb.label')}</span>
      <select
        data-model-thumb-select=""
        aria-label={t('model.thumb.label')}
        title={t('model.thumb.label')}
        value={override ?? 'auto'}
        disabled={disabled}
        style={{ ...selectStyle, ...(disabled ? { opacity: 0.55, cursor: 'default' } : {}) }}
        onChange={event => {
          if (disabled) return
          const value = event.currentTarget.value
          onPick(value === 'auto' ? null : value as SliderThumbId)
        }}
      >
        <option value="auto">{t('model.thumb.auto')}</option>
        <option value="block">{t('appearance.thumb.block')}</option>
        {RUNNER_IDS.map(id => (
          <option key={id} value={id}>{t(`appearance.thumb.${id}`)}</option>
        ))}
      </select>
      {isDeepseek && (
        <span role="group" aria-label={t('model.thumb.label')} data-whale-states="" style={whaleGroupStyle}>
          {DEEPSEEK_THUMB_STATES.map(id => {
            const active = activeWhale === id
            return (
              <button
                key={id}
                type="button"
                data-whale-state={id}
                aria-pressed={active}
                disabled={disabled}
                style={{ ...whaleButtonStyle(active), ...(disabled ? { opacity: 0.55, cursor: 'default' } : {}) }}
                onClick={event => {
                  event.stopPropagation()
                  if (disabled) return
                  onPick(id)
                }}
              >
                {t(`appearance.thumb.${id}`)}
              </button>
            )
          })}
        </span>
      )}
    </div>
  )
}

export default ModelThumbPicker
