/**
 * 「滑条外观」 as its own disclosure drawer (peer of the main thinking-levels
 * card). It owns its tlScope subscription, optimistic overlay and serialized
 * reset writes, so the appearance controls no longer bloat the main card.
 */
import { useCallback, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, JSX } from 'react'
import type { SettingsScope } from './scope-face.ts'
import { SliderAppearanceCard } from './appearance-card.tsx'
import type { SliderAppearanceField } from './appearance-card.tsx'
import { setWithRetry } from './settings-write.ts'

export interface SliderAppearanceDrawerProps {
  /** The plugin's own thinking-levels settings scope. */
  scope: SettingsScope<unknown>
  /** Locale copy thunk. */
  t: (key: string) => string
  /** Start expanded; the settings-page drawer defaults to collapsed so the
   *  main thinking-levels card stays the primary surface. */
  initialOpen?: boolean
}

const shellStyle: CSSProperties = {
  border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.35))',
  background: 'var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.05))',
  borderRadius: '12px',
}
const headerStyle: CSSProperties = {
  appearance: 'none',
  width: '100%',
  font: 'inherit',
  color: 'inherit',
  textAlign: 'left',
  cursor: 'pointer',
  background: 'none',
  border: 0,
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 16px',
}
const titleStyle: CSSProperties = { fontSize: '14px', fontWeight: 600, color: 'var(--dsw-alias-label-primary)' }
const descStyle: CSSProperties = { color: 'var(--dsw-alias-label-tertiary, rgba(127,127,127,0.8))', fontSize: '13px', lineHeight: 1.5 }

/**
 * Standalone 「滑条外观」 drawer: a collapsed-by-click disclosure whose body is
 * the controlled SliderAppearanceCard wired to the live tlScope snapshot.
 */
export function SliderAppearanceDrawer({ scope, t, initialOpen = false }: SliderAppearanceDrawerProps): JSX.Element {
  const [open, setOpen] = useState(initialOpen)
  const subscribe = useCallback((listener: () => void) => scope.subscribe(listener), [scope])
  const getSnapshot = useCallback(() => scope.getSnapshot(), [scope])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)
  const unavailable = snapshot.status === 'unavailable'
  const readonly = unavailable || !snapshot.writable
  const value = (snapshot.value ?? {}) as Record<string, unknown>
  const [pending, setPending] = useState<Partial<Record<SliderAppearanceField, unknown>>>({})
  const [writeError, setWriteError] = useState<string | null>(null)
  const viewValue = { ...value, ...pending }

  const write = (field: SliderAppearanceField, v: unknown): void => {
    setPending((cur) => ({ ...cur, [field]: v }))
    void setWithRetry(scope, field, v).then(({ ok }) => {
      setPending((cur) => {
        const rest = { ...cur }
        delete rest[field]
        return rest
      })
      if (!ok) setWriteError(t('card.writeError'))
    })
  }

  /** Reset batches persist one field at a time, awaiting each write so an
   *  optimistic-lock refresh between fields cannot drop the tail. */
  const writeMany = async (entries: readonly { field: SliderAppearanceField; value: unknown }[]): Promise<void> => {
    setPending((cur) => {
      const next = { ...cur }
      for (const entry of entries) next[entry.field] = entry.value
      return next
    })
    for (const entry of entries) {
      const { ok } = await setWithRetry(scope, entry.field, entry.value)
      setPending((cur) => {
        const rest = { ...cur }
        delete rest[entry.field]
        return rest
      })
      if (!ok) {
        setWriteError(t('card.writeError'))
        return
      }
    }
  }

  return (
    <div data-appearance-drawer="" style={shellStyle}>
      <button
        type="button"
        aria-expanded={open}
        data-appearance-drawer-toggle=""
        style={headerStyle}
        onClick={() => { setOpen((current) => !current) }}
      >
        <span style={{ flex: '1 1 0%', minWidth: 0 }}>
          <div style={titleStyle}>{t('appearance.title')}</div>
          <div style={descStyle}>{t('appearance.hint')}</div>
        </span>
        <svg
          width="16" height="16" viewBox="0 0 16 16" aria-hidden
          style={{ color: 'var(--dsw-alias-label-tertiary, rgba(127,127,127,0.8))', flex: '0 0 auto', transition: 'transform 0.16s', transform: open ? 'rotate(180deg)' : 'none' }}
        >
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open
        ? (
          <div data-appearance-drawer-body="" style={{ padding: '0 16px 14px' }}>
            {unavailable
              ? <div style={{ fontSize: '13px', color: 'var(--dsw-alias-label-tertiary)' }}>{t('card.unavailable')}</div>
              : (
                <SliderAppearanceCard
                  value={viewValue}
                  write={write}
                  writeMany={writeMany}
                  readonly={readonly}
                  t={t}
                  embedded
                />
              )}
            {writeError !== null && (
              <p role="status" style={{ margin: '8px 0 0', fontSize: '12px', color: 'var(--dsw-alias-danger, #e5484d)' }}>⚠ {writeError}</p>
            )}
            {!snapshot.writable && !unavailable && (
              <p style={{ margin: '8px 0 0', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' }}>{t('card.readonly')}</p>
            )}
          </div>
        )
        : null}
    </div>
  )
}

export default SliderAppearanceDrawer
