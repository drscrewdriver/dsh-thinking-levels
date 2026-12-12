/**
 * The agent-team collaboration row at the bottom of the takeover model panel.
 *
 * Why a re-draw instead of importing the official component: the shipped
 * `ui-agent-team` summary row lives in the harness client packages, which the
 * plugin neither value-imports (bundle purity gate) nor can depend on (its
 * primitives root package is a stub on the supported lines). So this row
 * reproduces the official behaviour over the same two host surfaces, without
 * leaving the plugin:
 *
 * - state: the session's `agentTeam` projection (`enabled`), read through the
 *   session standard seat's `useProjection` hook — the same read the official
 *   row performs (`useProjection('agentTeam')`);
 * - change: `remote.agentTeams.setEnabled(sessionId, enabled)`, surfaced into
 *   this component as a `TeamSwitchFace` (string error or null);
 * - visibility: root sessions only — an addressed sub-session
 *   (`useSession(s => s.subagent !== null)`) or a session listed with
 *   `origin === 'subagent'` renders nothing at all;
 * - close protection: when `modelSelection.lastUsed !== null` the official UI
 *   asks first; here the confirmation replaces the row inline (the takeover
 *   popup is a plain absolutely-positioned div, no primitives Modal), same copy
 *   and the same cancel/confirm pair;
 * - failure: the host message is shown inline and the switch stays clickable —
 *   never an optimistic flip, the projection is the only source of truth.
 *
 * Capability gate — a pure capability probe, never a version check: the
 * session standard seat's `useProjection` hook is simply absent on harness
 * lines that ship no `ui-session` client half, and `useProjection('agentTeam')`
 * is `undefined` while the host's `agent-team` row is not loaded/disabled.
 * One gate covers both: no projection → no row.
 *
 * Hook-order discipline: the three session hooks are resolved to module-level
 * no-op fallbacks BEFORE the gate, so every render calls the same hook count in
 * the same order — an early return never precedes a hook.
 */
import { useState } from 'react'
import type { CSSProperties, JSX } from 'react'

/** What the row calls: `null` on success, the host message on failure. */
export interface TeamSwitchFace {
  setEnabled(sessionId: string, enabled: boolean): Promise<string | null>
}

/** Every prop is optional except the session id and the copy thunk: hosts
 * without the session standard seat simply carry none of the hooks. */
export interface TeamModeRowProps {
  /** The seat's owning conversation. */
  sessionId: string
  /** The composer refuses interaction (host `locked`): the switch is disabled. */
  locked?: boolean
  /** The wired `remote.agentTeams` face; absent hides the row. */
  team?: TeamSwitchFace
  /** Session standard seat: projection reader. */
  useProjection?: (key: string) => unknown
  /** Session standard seat: addressed-session reader. */
  useSession?: (select: (session: { subagent?: unknown }) => unknown) => unknown
  /** Session standard seat: session-list reader. */
  useSessions?: (select: (state: { byId?: Record<string, { origin?: string }> }) => unknown) => unknown
  /** Locale copy thunk. */
  t: (key: string) => string
}

/* ── hook fallbacks: same call sites, no React state, no order drift ─────── */

const useNoProjection = (_key: string): unknown => undefined
const useNoSession = (_select: (session: { subagent?: unknown }) => unknown): unknown => undefined
const useNoSessions = (
  _select: (state: { byId?: Record<string, { origin?: string }> }) => unknown,
): unknown => undefined

/** The `agentTeam` projection state this row reads. */
interface AgentTeamState {
  enabled?: boolean
}

/** The `modelSelection` projection slice the close protection needs. */
interface ModelSelectionState {
  lastUsed?: unknown
}

/** Read one projection snapshot into a record, tolerating both the bare state
 * and the `{ value }` wrapper (the settings-handle shape; patched/older host
 * wrappers and test doubles must not turn a cosmetic read into a dead one). */
function projectionRecord(snapshot: unknown): Record<string, unknown> | undefined {
  if (typeof snapshot !== 'object' || snapshot === null) return undefined
  const record = snapshot as Record<string, unknown>
  const inner = record['value']
  return typeof inner === 'object' && inner !== null && !('enabled' in record) && !('lastUsed' in record)
    ? (inner as Record<string, unknown>)
    : record
}

/* ── inline styling (no CSS modules, no primitives in the client bundle) ── */

const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  paddingTop: '8px',
  marginTop: '2px',
  borderTop: '1px solid var(--dsw-alias-border-l2)',
}

const copyStyle: CSSProperties = {
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '1px',
}

const labelStyle: CSSProperties = {
  color: 'var(--dsw-alias-label-primary)',
  fontSize: '12px',
  lineHeight: '18px',
}

const descriptionStyle: CSSProperties = {
  color: 'var(--dsw-alias-label-tertiary)',
  fontSize: '11px',
  lineHeight: '15px',
}

/* The track must read as a control on every theme, including the near-white
 * panel: a layer-1 fill is invisible there, so the off state uses the layer-3
 * fill plus a level-3 border and an inset shadow for a recessed look. */
const switchStyle: CSSProperties = {
  flex: '0 0 auto',
  position: 'relative',
  width: '36px',
  height: '20px',
  padding: '0',
  border: '1px solid var(--dsw-alias-border-l3, rgba(118, 128, 150, 0.55))',
  borderRadius: '10px',
  background: 'var(--dsw-alias-bg-layer-3, rgba(118, 128, 150, 0.32))',
  cursor: 'pointer',
  transition: 'background 120ms ease, border-color 120ms ease',
  boxShadow: 'inset 0 1px 2px rgba(15, 20, 35, 0.16)',
}

const switchOnStyle: CSSProperties = {
  ...switchStyle,
  background: 'var(--dsw-alias-state-business-primary, #4d6bfe)',
  borderColor: 'var(--dsw-alias-state-business-primary, #4d6bfe)',
  boxShadow: 'inset 0 1px 2px rgba(15, 20, 35, 0.22)',
}

/* Disabled (locked composer or a write in flight) dims the control instead of
 * leaving it indistinguishable from an interactive one. */
const switchDisabledStyle: CSSProperties = {
  opacity: 0.45,
  cursor: 'default',
}

/* The textual state next to the track: the switch alone is a 36px shape on a
 * light panel, and the user asked for the position/state to be unmistakable. */
const stateStyle: CSSProperties = {
  flex: '0 0 auto',
  minWidth: '18px',
  textAlign: 'right',
  color: 'var(--dsw-alias-label-tertiary)',
  fontSize: '11px',
  lineHeight: '16px',
  fontVariantNumeric: 'tabular-nums',
}

const stateOnStyle: CSSProperties = {
  ...stateStyle,
  color: 'var(--dsw-alias-state-business-primary, #4d6bfe)',
}

const knobStyle: CSSProperties = {
  position: 'absolute',
  top: '1px',
  left: '1px',
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  background: '#fff',
  boxShadow: '0 1px 3px rgba(15, 20, 35, 0.45)',
  transition: 'transform 120ms ease',
}

const knobOnStyle: CSSProperties = {
  ...knobStyle,
  transform: 'translateX(16px)',
}

const confirmStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
}

const confirmCopyStyle: CSSProperties = {
  color: 'var(--dsw-alias-label-primary)',
  fontSize: '12px',
  lineHeight: '17px',
}

const confirmWarningStyle: CSSProperties = {
  color: 'var(--dsw-alias-label-tertiary)',
  fontSize: '11px',
  lineHeight: '15px',
}

const confirmActionsStyle: CSSProperties = {
  display: 'flex',
  gap: '6px',
  justifyContent: 'flex-end',
}

const secondaryButtonStyle: CSSProperties = {
  height: '22px',
  padding: '0 8px',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '6px',
  background: 'transparent',
  color: 'var(--dsw-alias-label-secondary)',
  font: 'inherit',
  fontSize: '12px',
  cursor: 'pointer',
}

const dangerButtonStyle: CSSProperties = {
  ...secondaryButtonStyle,
  borderColor: 'var(--dsw-alias-state-error-primary)',
  color: 'var(--dsw-alias-state-error-primary)',
}

const errorStyle: CSSProperties = {
  color: 'var(--dsw-alias-state-error-primary)',
  fontSize: '11px',
  lineHeight: '15px',
}

/**
 * The agent-team collaboration row.
 *
 * Renders nothing (root sessions only, capability-gated) unless every surface
 * is present; otherwise it keeps three local flags: `pending` (a write is in
 * flight), `confirming` (the close confirmation replaced the row) and `error`
 * (the last host message, cleared by the next attempt).
 */
export function TeamModeRow(props: TeamModeRowProps): JSX.Element | null {
  const { sessionId, locked, team, useProjection, useSession, useSessions, t } = props
  // Resolve the fallbacks BEFORE any call: the hook order below is fixed for
  // every host generation (a conditional call would break on the first flip).
  const readProjection = useProjection ?? useNoProjection
  const readSession = useSession ?? useNoSession
  const readSessions = useSessions ?? useNoSessions
  const [pending, setPending] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const teamState = projectionRecord(readProjection('agentTeam')) as AgentTeamState | undefined
  const enabled = teamState?.enabled === true
  // Close protection source: `lastUsed` (the last model the team actually
  // used). An absent projection means "never used" — the official row offers a
  // direct switch there, and so does this one.
  const lastUsed = (projectionRecord(readProjection('modelSelection')) as ModelSelectionState | undefined)?.lastUsed
  const addressed = readSession((session) =>
    typeof session === 'object' && session !== null
    && 'subagent' in session
    && (session as { subagent?: unknown }).subagent !== null) === true
  const listed = readSessions((state) =>
    typeof state === 'object' && state !== null
    && (state as { byId?: Record<string, { origin?: string }> }).byId?.[sessionId]?.origin === 'subagent') === true

  // One gate for every absence: no wired face, no projection (host too old, or
  // the `agent-team` row not loaded/disabled), or a sub-session.
  if (team === undefined) return null
  if (teamState === undefined) return null
  if (addressed || listed) return null

  const disabled = locked === true || pending

  /** Push one state to the host. No local write: the projection reports back. */
  const commit = (next: boolean): void => {
    setPending(true)
    setError(null)
    team.setEnabled(sessionId, next)
      .then((message) => { setError(message) })
      .catch((reason: unknown) => { setError(reason instanceof Error ? reason.message : String(reason)) })
      .then(() => { setPending(false) })
  }

  /** One tap on the switch: closing asks first when the team was used. */
  const toggle = (): void => {
    if (disabled) return
    if (enabled && lastUsed !== null && lastUsed !== undefined) {
      setConfirming(true)
      setError(null)
      return
    }
    commit(!enabled)
  }

  const toggleAria = enabled ? t('panel.team.on') : t('panel.team.off')

  return (
    <div style={confirmStyle}>
      {confirming
        ? (
          <div style={confirmStyle}>
            <span style={confirmCopyStyle}>{t('panel.team.disable')}</span>
            <span style={confirmWarningStyle}>{t('panel.team.disableWarning')}</span>
            <div style={confirmActionsStyle}>
              <button
                type="button"
                style={secondaryButtonStyle}
                onClick={() => { setConfirming(false) }}
              >
                {t('panel.team.cancel')}
              </button>
              <button
                type="button"
                disabled={pending}
                style={dangerButtonStyle}
                onClick={() => { setConfirming(false); commit(false) }}
              >
                {t('panel.team.confirmDisable')}
              </button>
            </div>
          </div>
        )
        : (
          <div style={rowStyle}>
            <span style={copyStyle}>
              <span style={labelStyle}>{t('panel.team.label')}</span>
              <span style={descriptionStyle}>{t('panel.team.description')}</span>
            </span>
            <span style={enabled ? stateOnStyle : stateStyle} data-team-state={enabled ? 'on' : 'off'}>
              {enabled ? t('panel.team.on') : t('panel.team.off')}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label={t('panel.team.label')}
              title={toggleAria}
              disabled={disabled}
              data-team-switch={enabled ? 'on' : 'off'}
              style={{
                ...(enabled ? switchOnStyle : switchStyle),
                ...(disabled ? switchDisabledStyle : undefined),
              }}
              onClick={toggle}
            >
              <span style={enabled ? knobOnStyle : knobStyle} aria-hidden="true" />
            </button>
          </div>
        )}
      {error !== null && (
        <span style={errorStyle} role="status">
          <span>{t('panel.team.failed')}</span>
          <span>{error}</span>
        </span>
      )}
    </div>
  )
}

export default TeamModeRow