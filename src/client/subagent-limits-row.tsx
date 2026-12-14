/**
 * Subagent delegation limits row in the takeover model panel.
 *
 * Sits directly below the agent-team row and edits the host `subagent`
 * namespace's two numeric limits (maximum recursion depth and subagent
 * parallelism). Visibility is capability-gated: no scope handle or a scope
 * status other than `ready` renders nothing, so hosts that serve no
 * `subagent` namespace (or carry no effective integers) keep the panel
 * unchanged.
 *
 * Writes are gesture-committed: dragging or holding a range key only updates
 * local draft state; pointer release or key release commits one `set` through
 * the namespace handle, which carries the host revision fence. A refused write
 * reports through the panel toast and the display returns to the authoritative
 * snapshot. Stored values outside the slider band display as-is and are never
 * clamped on open.
 */
import { useState, useSyncExternalStore } from 'react'
import type { CSSProperties, JSX } from 'react'
import type { SettingsScope } from './scope-face.ts'

/** One delegation limit the row writes through the namespace handle. */
export type SubagentLimitField = 'maxDepth' | 'maxActiveSubagents'

/** The `subagent` namespace fields this row reads. */
export interface SubagentLimitsSection {
  maxDepth?: unknown
  maxActiveSubagents?: unknown
}

/** Props of the delegation-limits row. */
export interface SubagentLimitsRowProps {
  /** The host `subagent` config form; absent hides the row. */
  scope?: SettingsScope<SubagentLimitsSection>
  /** The composer refuses interaction (host `locked`): the cells and slider disable. */
  locked?: boolean
  /** Locale copy thunk. */
  t: (key: string) => string
  /** Report a failed write through the panel toast. */
  reportFailure?: (message: string) => void
}

const FIELDS: readonly SubagentLimitField[] = ['maxDepth', 'maxActiveSubagents']

/**
 * Slider bounds per limit. The settings page still accepts larger values; the
 * slider only produces a value inside its own band, so an out-of-band stored
 * value shows as itself and is never silently clamped on open.
 */
const RANGE: Record<SubagentLimitField, { min: number; max: number }> = {
  maxDepth: { min: 0, max: 5 },
  maxActiveSubagents: { min: 1, max: 16 },
}

const LABEL_KEY: Record<SubagentLimitField, string> = {
  maxDepth: 'subagentMaxDepth',
  maxActiveSubagents: 'subagentMaxActive',
}

/** Keys the range handles itself; they commit once on release. */
const COMMIT_KEYS = new Set([
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown',
])

const clamp = (value: number, field: SubagentLimitField): number =>
  Math.min(RANGE[field].max, Math.max(RANGE[field].min, value))

/** Stable snapshot used while the scope handle is absent. */
const ABSENT_SNAPSHOT = Object.freeze({
  status: 'unavailable' as const,
  value: undefined,
  revision: undefined,
  writable: false,
  base: undefined,
  user: undefined,
  mode: 'memory' as const,
})

const noopUnsubscribe = (): void => {}

/** Effective values the row renders, or undefined while unavailable. */
interface EffectiveLimits {
  maxDepth: number
  maxActiveSubagents: number
  writable: boolean
}

function readLimits(
  snapshot: ReturnType<SettingsScope<SubagentLimitsSection>['getSnapshot']>,
): EffectiveLimits | undefined {
  if (snapshot.status !== 'ready') return undefined
  const value = snapshot.value
  if (value === undefined) return undefined
  const maxDepth = value.maxDepth
  const maxActiveSubagents = value.maxActiveSubagents
  if (typeof maxDepth !== 'number' || !Number.isSafeInteger(maxDepth) || maxDepth < 0) return undefined
  if (typeof maxActiveSubagents !== 'number' || !Number.isSafeInteger(maxActiveSubagents) || maxActiveSubagents < 1) {
    return undefined
  }
  return { maxDepth, maxActiveSubagents, writable: snapshot.writable === true }
}

/* ── inline styling (no CSS modules, only --dsw-* tokens) ──────────────── */

const rowStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  paddingTop: '8px',
  marginTop: '2px',
  borderTop: '1px solid var(--dsw-alias-border-l2)',
}

const cellsStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '6px',
}

const cellStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  minWidth: 0,
  padding: '6px 8px',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '6px',
  background: 'transparent',
  color: 'var(--dsw-alias-label-primary)',
  font: 'inherit',
  textAlign: 'start',
  cursor: 'pointer',
}

const cellExpandedStyle: CSSProperties = {
  borderColor: 'var(--dsw-alias-state-business-primary)',
}

const cellDisabledStyle: CSSProperties = {
  opacity: 0.6,
  cursor: 'default',
}

const labelStyle: CSSProperties = {
  overflow: 'hidden',
  color: 'var(--dsw-alias-label-secondary)',
  fontSize: '12px',
  lineHeight: '18px',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}

const valueStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  fontSize: '14px',
  lineHeight: '20px',
  fontVariantNumeric: 'tabular-nums',
}

const bandStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '2px 4px 4px',
}

const rangeStyle: CSSProperties = {
  flex: '1 1 auto',
  minWidth: 0,
  accentColor: 'var(--dsw-alias-state-business-primary)',
}

const bandValueStyle: CSSProperties = {
  flex: '0 0 auto',
  minWidth: '2ch',
  color: 'var(--dsw-alias-label-secondary)',
  fontSize: '12px',
  lineHeight: '18px',
  fontVariantNumeric: 'tabular-nums',
  textAlign: 'end',
}

/**
 * Render the delegation-limits row, or nothing while the host serves no
 * readable `subagent` limits.
 * @param props - subagent scope, composer lock, locale copy and failure reporter.
 * @returns The two-cell row with at most one expanded slider band, or null.
 */
export function SubagentLimitsRow({
  scope, locked, t, reportFailure,
}: SubagentLimitsRowProps): JSX.Element | null {
  // Hooks run before the capability gate so hook order never depends on the host.
  const snapshot = useSyncExternalStore(
    listener => scope?.subscribe(listener) ?? noopUnsubscribe,
    () => scope?.getSnapshot() ?? ABSENT_SNAPSHOT,
  )
  const [openField, setOpenField] = useState<SubagentLimitField | null>(null)
  const [draft, setDraft] = useState<number | null>(null)
  const [pending, setPending] = useState<SubagentLimitField | null>(null)
  const limits = readLimits(snapshot)
  if (scope === undefined || limits === undefined) return null
  const form = scope

  const disabled = limits.writable !== true || locked === true
  const busy = disabled || pending !== null

  const toggle = (field: SubagentLimitField): void => {
    if (busy) return
    setOpenField(previous => (previous === field ? null : field))
    setDraft(null)
  }

  const commit = (field: SubagentLimitField, value: number): void => {
    // A gesture that ends where it started has nothing to write. Leaving the
    // stored value alone also keeps an out-of-band number from being clamped
    // behind the user's back.
    if (value === limits[field]) {
      setDraft(null)
      return
    }
    setPending(field)
    const fail = (): void => { reportFailure?.(t('saveFailed')) }
    let request: Promise<boolean>
    try {
      request = form.set(field, value)
    } catch {
      setPending(null)
      setDraft(null)
      fail()
      return
    }
    void request
      .then((accepted) => { if (accepted === false) fail() }, fail)
      .then(() => {
        setPending(null)
        setDraft(null)
      })
  }

  const sliderValue = (field: SubagentLimitField): number =>
    clamp(draft !== null && openField === field ? draft : limits[field], field)

  return (
    <div style={rowStyle}>
      <div style={cellsStyle}>
        {FIELDS.map((field) => {
          const expanded = openField === field
          return (
            <button
              key={field}
              type="button"
              data-limit-field={field}
              aria-expanded={expanded}
              aria-label={`${t(LABEL_KEY[field])} ${String(limits[field])}`}
              disabled={busy}
              style={{
                ...cellStyle,
                ...(expanded ? cellExpandedStyle : undefined),
                ...(busy ? cellDisabledStyle : undefined),
              }}
              onClick={() => { toggle(field) }}
            >
              <span style={labelStyle}>{t(LABEL_KEY[field])}</span>
              <span style={valueStyle} data-limit-value={String(limits[field])}>
                {String(limits[field])}
              </span>
            </button>
          )
        })}
      </div>
      {openField !== null
        ? (
          <div
            data-limit-band={openField}
            style={bandStyle}
            // The panel's model rows walk on these keys; inside the band they
            // belong to the range, which already moves on the keydown.
            onKeyDown={(event) => {
              if (event.key === 'ArrowUp' || event.key === 'ArrowDown') event.stopPropagation()
            }}
          >
            <input
              type="range"
              data-limit-slider={openField}
              aria-label={t(LABEL_KEY[openField])}
              min={RANGE[openField].min}
              max={RANGE[openField].max}
              step={1}
              value={sliderValue(openField)}
              disabled={busy}
              style={rangeStyle}
              onChange={(event) => { setDraft(Number(event.currentTarget.value)) }}
              onInput={(event) => { setDraft(Number(event.currentTarget.value)) }}
              onPointerUp={() => {
                if (draft !== null) commit(openField, draft)
              }}
              onKeyUp={(event) => {
                if (COMMIT_KEYS.has(event.key) && draft !== null) commit(openField, draft)
              }}
            />
            <span style={bandValueStyle} data-limit-readout={openField}>
              {String(sliderValue(openField))}
            </span>
          </div>
        )
        : null}
    </div>
  )
}

export default SubagentLimitsRow
