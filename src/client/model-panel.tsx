/**
 * Model-seat panel for the composer (`conversation.input.model`).
 *
 * Why this seat: the shipped `ModelSelect` renders no slots inside its popup,
 * so a plugin can never contribute *into* that panel — the working pattern
 * (proven by dsh-reasoning-effort) is to occupy the model seat itself: one
 * registered entry named after the seat with `priority: -1` replaces the
 * shipped trigger and popup outright. This component then renders its own
 * picker over the harness's shared model directory (`modelDirectories`
 * service), so model switching keeps working, and adds what the official
 * popup cannot offer: a context-window editor on every model line.
 *
 * Per-line context window (the "max context window" moved into each line):
 * each model row carries a compact chip showing the model's effective
 * `contextWindow`; clicking it opens an inline editor row (preset slider,
 * custom-integer input, Clear). Writes follow the same two-family discipline
 * the retired composer pill used (both consumed live by
 * `resolveModelInfo(...).context.contextWindow`, effective on the next
 * request without a restart):
 * - Custom gateways (`llm-pi-ai` providers): writes the model entry's
 *   `contextWindow` under `providers[provider].models[i]`; a gateway model
 *   missing from the config has no write target and renders the chip disabled.
 * - Official DeepSeek (`deepseek-official`, the `llm-deepseek` entry): writes
 *   the catalog model's `contextWindow` when listed, otherwise caps via
 *   `defaultContextWindow`.
 *
 * Per-line reasoning effort (the 改造 panel): the retired per-line `<select>`
 * became an effort chip that expands an inline segment slider
 * (`EffortSlider`) under the model line — stop count adapts to the model's
 * advertised efforts, `auto` sits leftmost, the thumb follows the pointer and
 * snaps on release. The thumb comes from the slider appearance config
 * (`sliderThumb`): `auto` matches the model family's runner, `block` forces
 * the block fallback, runner ids pin one strip (`resolveThumb`). The select's
 * "provider default" reset survives as the ↺ button of the slider row
 * (submits the declared `defaultEffort`).
 *
 * Graceful degradation: when the harness provides no `modelDirectories`
 * service (older lines) the registration is skipped entirely and the shipped
 * model selector stays untouched.
 */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, JSX } from 'react'
import type { SettingsScope } from './scope-face.ts'
import { ContextRing } from './context-ring.tsx'
import { EffortSlider } from './effort-slider/index.tsx'
import { sliderAppearanceOf } from './effort-slider/appearance.ts'
import { isDeepseekModel, resolveThumb } from './effort-slider/thumbs.ts'
import { ModelThumbPicker } from './model-thumb-picker.tsx'
import { setWithRetry } from './settings-write.ts'
import { nearestEffortStopIndex, orderEffortsForSlider } from '../thinking-level.ts'
import { resolveTheme } from './effort-slider/themes/index.ts'
import {
  normalizeThumbOverrides, paletteColorAt, resolveSliderPalette, thumbOverrideKey,
  type SliderThumbId, type SliderThumbOverrideMap,
} from '../slider-appearance.ts'
import { CONTEXT_WINDOW_PRESETS, formatContextWindow, validateContextWindow } from '../context-window.ts'
import { TeamModeRow } from './team-mode-row.tsx'
import type { TeamSwitchFace } from './team-mode-row.tsx'
import { SubagentLimitsRow } from './subagent-limits-row.tsx'
import type { SubagentLimitsSection } from './subagent-limits-row.tsx'

/** The official DeepSeek provider route owned by the llm-deepseek adapter. */
const DEEPSEEK_PROVIDER = 'deepseek-official'
/** llm-deepseek's native default context capacity (DEFAULT_CONTEXT_WINDOW).
 * exported for the settings-card editor (4.4.0, takeoverUi off). */
export const DEEPSEEK_DEFAULT_WINDOW = 1_000_000
/** Slider stop an unset window parks on: the thumb needs a position, the readout stays "unset". */
const UNSET_STOP_INDEX = CONTEXT_WINDOW_PRESETS.findIndex(preset => preset.value === 256_000)

/** Snapshot shown when the session's directory face is unavailable. */
const UNAVAILABLE_STATE: ModelDirectoryState = {
  status: 'loading',
  groups: [],
  current: null,
  error: null,
}

/**
 * The absent-own-settings-scope snapshot: a module-level CONSTANT —
 * `useSyncExternalStore` demands a stable getSnapshot value, an inline
 * literal re-renders forever (the #185 pattern proven on the capability
 * card's transport face).
 */
const TL_ABSENT_SNAPSHOT = Object.freeze({
  status: 'unavailable' as const,
  value: undefined,
  revision: undefined,
  writable: false,
  base: undefined,
  user: undefined,
  mode: 'memory' as const,
})

/** One injected face: the shared model directory plus the two config forms. */
export interface ModelPanelInjected {
  /**
   * The session's shared model directory store, loader and selector.
   * Undefined when the resolver refused this session (odd session shape):
   * the panel renders its unavailable notice instead of crashing — a thrown
   * render abdicates the seat entry and the shipped selector comes back.
   */
  directory: ModelDirectoryFace | undefined
  /** The `llm-pi-ai` config form (custom gateway models). */
  piAiScope: SettingsScope<unknown>
  /** The `llm-deepseek` config form (official DeepSeek models). */
  deepseekScope: SettingsScope<unknown>
  /**
   * The plugin's OWN settings scope: the trigger chip reads the configured
   * `level` as the user-intent source (issue #5). Absent on hosts without the
   * settings channel — the chip then falls back to the directory value.
   */
  tlScope?: SettingsScope<unknown>
  /**
   * The effort the session's last committed request actually carried, folded
   * from our own `tlAutoSchedule` projection (issue #11). Undefined when the
   * projection channel is absent or the session has no committed request yet —
   * the chip then shows the plain intent label.
   *
   * Distinct from `directory.current.reasoningEffort`, which is the host's
   * `modelSelection.next` (user intent): with `auto` selected that value stays
   * `'auto'` forever, which is exactly why the chip used to show "Auto" while
   * requests went out as `high`.
   */
  lastEffectiveEffort?: string
  /**
   * The host's agent-team write face (`remote.agentTeams.setEnabled`), wrapped
   * so a call never throws. Undefined on hosts without the service — the
   * footer's team row then hides the same way an absent `agentTeam` projection
   * hides it (src/client/team-mode-row.tsx owns the gate).
   */
  team?: TeamSwitchFace
  /**
   * The host `subagent` config form (maximum recursion depth / subagent
   * parallelism). Absent when the host has no settings channel; a handle for
   * an unserved namespace reports `unavailable` — both hide the limits row.
   */
  subagentScope?: SettingsScope<SubagentLimitsSection>
}

/** Full props: the injected face + the session standard seat + locale copy. */
export interface ModelPanelProps extends ModelPanelInjected {
  /** The session id of the slot's owning conversation (standard seat). */
  sessionId: string
  /** Locale copy thunk. */
  t: (key: string) => string
  /** The composer refuses interaction (host `locked`): the team row is disabled. */
  locked?: boolean
  /**
   * Session standard seats, injected at runtime by the host's seat machinery.
   * All three are optional and the panel passes them straight through: on
   * harness lines without the `ui-session` client half they are absent as a
   * batch, and the team row then hides itself.
   */
  useProjection?: (key: string) => unknown
  useSession?: (select: (session: { subagent?: unknown }) => unknown) => unknown
  useSessions?: (select: (state: { byId?: Record<string, { origin?: string }> }) => unknown) => unknown
}

/* ── shared inline styling (no CSS modules in the client bundle) ───────── */

const rootStyle: CSSProperties = {
  position: 'relative',
  display: 'inline-flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  minWidth: 0,
  flex: '0 1 auto',
  maxWidth: '100%',
}

const triggerStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  height: '26px',
  padding: '0 10px',
  background: 'var(--dsw-alias-bg-layer-1)',
  color: 'var(--dsw-alias-label-primary)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '8px',
  fontSize: '12px',
  lineHeight: '18px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  maxWidth: '220px',
  flex: '1 1 160px',
  minWidth: 0,
}

const triggerNameStyle: CSSProperties = {
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const triggerEffortStyle: CSSProperties = {
  flex: '0 0 auto',
  maxWidth: '72px',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  color: 'var(--dsw-alias-label-tertiary)',
}

const chevronStyle: CSSProperties = {
  flex: '0 0 auto',
  fontSize: '9px',
  color: 'var(--dsw-alias-label-tertiary)',
}

const popStyle: CSSProperties = {
  position: 'absolute',
  bottom: 'calc(100% + 8px)',
  left: '0',
  // Above host chrome (the composer tool rows render z-indexed FABs); capped
  // by the viewport so a narrow chat column can still reach every row.
  zIndex: 1300,
  width: 'min(360px, calc(100vw - 24px))',
  padding: '8px',
  background: 'var(--dsw-alias-bg-layer-3)',
  color: 'var(--dsw-alias-label-primary)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '10px',
  boxShadow: '0 8px 28px rgba(0,0,0,0.18)',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
}

const backdropStyle: CSSProperties = { position: 'fixed', inset: 0, zIndex: 1299 }

const modelsStyle: CSSProperties = { maxHeight: '320px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2px' }

const providerToggleStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  width: '100%',
  padding: '6px 8px',
  border: 'none',
  borderRadius: '6px',
  background: 'transparent',
  color: 'var(--dsw-alias-label-secondary)',
  font: 'inherit',
  fontSize: '12px',
  cursor: 'pointer',
  textAlign: 'left',
}

const providerNameStyle: CSSProperties = { flex: '1 1 auto', fontWeight: 600 }

const providerMetaStyle: CSSProperties = {
  flex: '0 0 auto',
  color: 'var(--dsw-alias-label-tertiary)',
  fontSize: '11px',
}

/** The model-line row CONTAINER: highlight surface + flex parent of pick/select/chip.
* Wraps so the inline window editor (a flex item too) takes its own full line. */
const modelRowStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '6px',
  width: '100%',
  borderRadius: '6px',
}

const modelRowActiveStyle: CSSProperties = {
  ...modelRowStyle,
  background: 'var(--dsw-alias-state-business-primary-weak, var(--dsw-alias-interactive-bg-hover, transparent))',
}

/** The pick button inside the row: name/description/✓, keeps the row's old padding. */
const modelPickStyle: CSSProperties = {
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '6px 4px 6px 18px',
  border: 'none',
  background: 'transparent',
  color: 'var(--dsw-alias-label-primary)',
  font: 'inherit',
  fontSize: '12px',
  cursor: 'pointer',
  textAlign: 'left',
}

const modelCopyStyle: CSSProperties = {
  flex: '1 1 auto',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '1px',
}

const modelNameStyle: CSSProperties = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }

const checkStyle: CSSProperties = { flex: '0 0 auto', color: 'var(--dsw-alias-state-business-primary)' }

const chipStyle: CSSProperties = {
  flex: '0 0 auto',
  height: '18px',
  padding: '0 6px',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '5px',
  background: 'var(--dsw-alias-bg-layer-1)',
  color: 'var(--dsw-alias-label-secondary)',
  fontSize: '11px',
  lineHeight: '16px',
  fontFamily: 'var(--ds-font-family-code, monospace)',
  fontVariantNumeric: 'tabular-nums',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  marginRight: '8px',
}

const chipDisabledStyle: CSSProperties = { ...chipStyle, cursor: 'default', opacity: 0.55 }

/** The per-line effort chip (ex-select): shows the line's effective level name. */
const effortChipStyle: CSSProperties = {
  flex: '0 0 auto',
  height: '18px',
  maxWidth: '96px',
  padding: '0 6px',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '5px',
  background: 'var(--dsw-alias-bg-layer-1)',
  color: 'var(--dsw-alias-label-secondary)',
  fontSize: '11px',
  lineHeight: '16px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  userSelect: 'none',
}

const editorRowStyle: CSSProperties = {
  flex: '1 1 100%',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  margin: '2px 8px 6px 18px',
  padding: '6px',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '6px',
  background: 'var(--dsw-alias-bg-layer-1)',
  fontSize: '12px',
  // Stack above the neighboring model rows: the slider's girl/flare layers
  // must not lose the paint order against the row containers below it.
  position: 'relative',
  zIndex: 2,
}

const labelStyle: CSSProperties = {
  flex: '0 0 auto',
  color: 'var(--dsw-alias-label-tertiary)',
  whiteSpace: 'nowrap',
}

/** The effort editor uses the full popup width: header row + full-width slider below. */
const effortEditorStyle: CSSProperties = {
  ...editorRowStyle,
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '2px',
  margin: '2px 4px 6px 8px',
  padding: '6px 6px 4px',
}
const effortHeaderStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '6px',
  minHeight: '18px',
}

const sliderStyle: CSSProperties = {
  flex: '1 1 auto',
  minWidth: '48px',
  maxWidth: '170px',
  height: '14px',
  margin: '0',
  padding: '0',
  accentColor: 'var(--dsw-alias-state-business-primary)',
  cursor: 'pointer',
}

const valueStyle: CSSProperties = {
  flex: '0 0 auto',
  minWidth: '24px',
  textAlign: 'right',
  color: 'var(--dsw-alias-label-primary)',
  fontFamily: 'var(--ds-font-family-code, monospace)',
  fontVariantNumeric: 'tabular-nums',
}

const actionButtonStyle: CSSProperties = {
  flex: '0 0 auto',
  height: '18px',
  padding: '0 6px',
  border: '1px solid transparent',
  borderRadius: '4px',
  background: 'transparent',
  color: 'var(--dsw-alias-label-secondary)',
  font: 'inherit',
  cursor: 'pointer',
}

const inputStyle: CSSProperties = {
  flex: '1 1 auto',
  minWidth: '0',
  boxSizing: 'border-box',
  padding: '2px 6px',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '5px',
  background: 'var(--dsw-alias-bg-layer-1)',
  color: 'var(--dsw-alias-label-primary)',
  font: 'inherit',
}

const errorStyle: CSSProperties = {
  flex: '0 0 auto',
  color: 'var(--dsw-alias-state-error-primary)',
  fontSize: '11px',
}

const statusStyle: CSSProperties = {
  padding: '10px 8px',
  fontSize: '12px',
  color: 'var(--dsw-alias-label-tertiary)',
}

const errorBannerStyle: CSSProperties = {
  padding: '6px 8px',
  borderRadius: '6px',
  background: 'var(--dsw-alias-interactive-bg-hover-danger)',
  color: 'var(--dsw-alias-state-error-primary)',
  fontSize: '11px',
}

const toastStyle: CSSProperties = {
  padding: '6px 8px',
  borderRadius: '6px',
  background: 'var(--dsw-alias-interactive-bg-hover-danger)',
  color: 'var(--dsw-alias-state-error-primary)',
  fontSize: '11px',
  lineHeight: '16px',
}

/* ── helpers over the settings user layer ──────────────────────────────── */

/** The user-layer `providers` value of the llm-pi-ai namespace, when present. */
function providersOf(snapshot: unknown): Record<string, unknown> {
  if (typeof snapshot !== 'object' || snapshot === null) return {}
  // 0.1.7+ snapshots carry the user layer; ≤0.1.6 settingsScope snapshots
  // carry the merged section as `value` — read whichever the host provides.
  const user = (snapshot as { user?: unknown }).user
    ?? (snapshot as { value?: unknown }).value
  if (typeof user !== 'object' || user === null || Array.isArray(user)) return {}
  const providers = (user as Record<string, unknown>)['providers']
  return typeof providers === 'object' && providers !== null && !Array.isArray(providers)
    ? providers as Record<string, unknown>
    : {}
}

/** The user-layer `models`/`defaultContextWindow` of the llm-deepseek namespace. */
export function deepseekSectionOf(snapshot: unknown): {
  models?: Record<string, unknown>[]
  defaultContextWindow?: number
} {
  if (typeof snapshot !== 'object' || snapshot === null) return {}
  const user = (snapshot as { user?: unknown }).user
  if (typeof user !== 'object' || user === null || Array.isArray(user)) return {}
  const section = user as { models?: unknown; defaultContextWindow?: unknown }
  const models = Array.isArray(section.models)
    ? section.models.filter((model): model is Record<string, unknown> =>
      typeof model === 'object' && model !== null && !Array.isArray(model))
    : undefined
  const defaultContextWindow = typeof section.defaultContextWindow === 'number'
    ? section.defaultContextWindow
    : undefined
  return {
    ...models === undefined ? {} : { models },
    ...defaultContextWindow === undefined ? {} : { defaultContextWindow },
  }
}

/** One model entry's declared contextWindow, when present. */
export function contextWindowOf(model: Record<string, unknown>): number | undefined {
  const value = model['contextWindow']
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : undefined
}

/** A provider's model entry in the llm-pi-ai user layer, when present. */
function piModelEntry(
  providers: Record<string, unknown>,
  provider: string,
  model: string,
): Record<string, unknown> | undefined {
  const profile = providers[provider] as { models?: unknown[] } | undefined
  const entry = profile !== undefined && Array.isArray(profile.models)
    ? profile.models.find((candidate): candidate is Record<string, unknown> =>
      typeof candidate === 'object' && candidate !== null && (candidate as Record<string, unknown>)['id'] === model)
    : undefined
  return entry
}

/** The slider stop nearest to a committed token count. */
function stopIndexOf(value: number | undefined): number {
  if (value === undefined) return Math.max(0, UNSET_STOP_INDEX)
  let best = 0
  let bestDistance = Number.POSITIVE_INFINITY
  CONTEXT_WINDOW_PRESETS.forEach((preset, index) => {
    const distance = Math.abs(preset.value - value)
    if (distance < bestDistance) {
      bestDistance = distance
      best = index
    }
  })
  return best
}

/**
 * The model-seat panel: replaces the shipped model selector on this seat and
 * renders one picker whose every model line carries a context-window chip
 * (the "max context window" editor moved into each line).
 * @param props - injected directory + config forms, session seat, copy.
 */
export function ModelPanel({
  directory, piAiScope, deepseekScope, tlScope, sessionId, lastEffectiveEffort, t,
  team, subagentScope, locked, useProjection, useSession, useSessions,
}: ModelPanelProps): JSX.Element {
  const state = useSyncExternalStore(
    listener => directory?.store.subscribe(listener) ?? (() => {}),
    () => directory?.store.getSnapshot() ?? UNAVAILABLE_STATE,
  )
  const piSnapshot = useSyncExternalStore(
    listener => piAiScope.subscribe(listener),
    () => piAiScope.getSnapshot(),
  )
  const dsSnapshot = useSyncExternalStore(
    listener => deepseekScope.subscribe(listener),
    () => deepseekScope.getSnapshot(),
  )
  const tlSnapshot = useSyncExternalStore(
    listener => tlScope?.subscribe(listener) ?? (() => {}),
    () => (tlScope === undefined ? TL_ABSENT_SNAPSHOT : tlScope.getSnapshot()),
  )
  /** The configured default level: the chip's user-intent fallback (issue #5). */
  const configLevel = (tlSnapshot.status === 'ready'
    ? (tlSnapshot.value as { level?: string } | undefined)?.level
    : undefined) ?? 'auto'
  /**
   * Issue #16: the plugin's own context ring is opt-out — the host already
   * renders its shipped ContextMeter in the composer dock. Default true keeps
   * the previous behaviour; false removes the ring from this row entirely.
   */
  const showContextRing = (tlSnapshot.status === 'ready'
    ? (tlSnapshot.value as { contextRing?: boolean } | undefined)?.contextRing
    : undefined) ?? true
  /** The configured slider appearance; each axis independently falls back to its default. */
  const sliderAppearance = sliderAppearanceOf(tlSnapshot.status === 'ready' ? tlSnapshot.value : undefined)
  /** Stored per-model thumb overrides (volatile `sliderThumbByModel`), sanitized. */
  const thumbOverrides = normalizeThumbOverrides(tlSnapshot.status === 'ready'
    ? (tlSnapshot.value as { sliderThumbByModel?: unknown } | undefined)?.sliderThumbByModel
    : undefined)
  /** Optimistic overlay while a `sliderThumbByModel` write is in flight; null = follow the snapshot. */
  const [pendingThumbs, setPendingThumbs] = useState<SliderThumbOverrideMap | null>(null)
  const thumbSeqRef = useRef(0)
  const effectiveThumbs = pendingThumbs ?? thumbOverrides
  const thumbWritable = tlSnapshot.status === 'ready' && tlSnapshot.writable && tlScope !== undefined

  /**
   * The effort explicitly picked in THIS mount — the authoritative intent
   * until the session changes (issue #5). The directory's merged `current`
   * cannot tell a persisted `auto` pending from a scheduler-resolved wire
   * level apart; a local pick can, so it wins whenever it exists.
   */
  const [selectedEffort, setSelectedEffort] = useState<string | undefined>(undefined)
  // Monotone guard for optimistic effort picks: a slow failed older write must
  // never roll back a newer pick the user already sees on screen.
  const effortSeqRef = useRef(0)

  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set())
  // One inline editor at a time: the context-window editor or the effort slider,
  // expanded under their own model line (the row wraps it onto its own line).
  const [editing, setEditing] = useState<{ provider: string; model: string; kind: 'context' | 'effort' } | null>(null)
  const [draft, setDraft] = useState<number | null>(null)
  const [custom, setCustom] = useState(false)
  const [raw, setRaw] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  // Panel-local transient toast: the limits row's failed writes surface here
  // and auto-dismiss, never leaving an optimistic value on screen.
  const [toast, setToast] = useState<{ seq: number; text: string } | null>(null)
  const toastSeq = useRef(0)
  // Popup filter query (issue #3: the official popup's search must survive
  // the takeover; the threshold `> 4` mirrors the shipped selector's rule).
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    directory?.load().catch(() => { /* surfaced on the shared store */ })
  }, [directory, open])

  // Intent is per-session: a new conversation starts with no local pick.
  useEffect(() => {
    effortSeqRef.current += 1
    setSelectedEffort(undefined)
  }, [sessionId])

  const close = useCallback((): void => {
    setOpen(false)
    setEditing(null)
    setError(null)
    setQuery('')
    setToast(null)
  }, [])

  /** Report one limits-row write failure through the panel toast. */
  const reportFailure = useCallback((text: string): void => {
    toastSeq.current += 1
    setToast({ seq: toastSeq.current, text })
  }, [])

  useEffect(() => {
    if (toast === null) return
    const timer = setTimeout(() => {
      setToast(current => (current?.seq === toast.seq ? null : current))
    }, 4000)
    return () => { clearTimeout(timer) }
  }, [toast])

  useEffect(() => {
    if (!open) return
    const onOutside = (event: globalThis.MouseEvent): void => {
      const target = event.target
      if (target instanceof Node && rootRef.current?.contains(target)) return
      close()
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [close, open])

  const writable = piSnapshot.status === 'ready' && piSnapshot.writable
    && dsSnapshot.status === 'ready' && dsSnapshot.writable

  const current = useMemo(() => {
    if (state.current === null) return undefined
    for (const group of state.groups) {
      if (group.id !== state.current.provider) continue
      const model = group.models.find(candidate => candidate.id === state.current?.model)
      if (model !== undefined) return { model, name: model.name, provider: group.id }
    }
    return undefined
  }, [state])

  const providers = useMemo(() => providersOf(piSnapshot), [piSnapshot])
  const dsSection = useMemo(() => deepseekSectionOf(dsSnapshot), [dsSnapshot])

  // Popup filtering (issue #3): the takeover popup must offer what the
  // shipped popup offers — a search row once the catalog outgrows quick
  // scanning (`> 4`, the shipped rule), matching name/id case-insensitively
  // and keeping the provider grouping. An empty needle rides the full list.
  const needle = query.trim().toLowerCase()
  const totalModels = useMemo(
    () => state.groups.reduce((count, group) => count + group.models.length, 0),
    [state.groups],
  )
  const showSearch = totalModels > 4
  const visibleGroups = useMemo(() => (needle === ''
    ? state.groups
    : state.groups
      .map(group => ({
        ...group,
        models: group.models.filter(model =>
          model.name.toLowerCase().includes(needle) || model.id.toLowerCase().includes(needle)),
      }))
      .filter(group => group.models.length > 0)), [state.groups, needle])

  /** The effective window of one model line, resolved against its family.
   * Declared BEFORE activeWindow: the ring's window-fallback memo calls this
   * in its factory, and a const arrow below the first caller would be a
   * temporal-dead-zone ReferenceError on every mount with a selected model
   * (the seat then abdicates and the shipped selector takes over). */
  const windowOf = (provider: string, model: string): number | undefined => {
    if (provider === DEEPSEEK_PROVIDER) {
      const models = dsSection.models ?? []
      const index = models.findIndex(entry => entry['id'] === model)
      return index >= 0 ? contextWindowOf(models[index]) : dsSection.defaultContextWindow
    }
    const entry = piModelEntry(providers, provider, model)
    return entry === undefined ? undefined : contextWindowOf(entry)
  }

  /** The active model's declared capacity — the ring's window fallback. */
  const activeWindow = useMemo(() => {
    if (current === undefined) return undefined
    return windowOf(current.provider, current.model.id ?? current.model.name ?? '')
  }, [current, providers, dsSection]) as number | undefined

  /** Whether one model line has a config write target. */
  const writableLine = (provider: string, model: string): boolean => {
    if (!writable) return false
    if (provider === DEEPSEEK_PROVIDER) return true
    return piModelEntry(providers, provider, model) !== undefined
  }

  /** Commit (or delete) one model line's context window. */
  const commitWindow = (provider: string, model: string, value: number | undefined): void => {
    setBusy(true)
    const done = (): void => { setBusy(false); setDraft(null) }
    if (provider === DEEPSEEK_PROVIDER) {
      const models = (deepseekSectionOf(dsSnapshot).models ?? []).map(entry => ({ ...entry }))
      const index = models.findIndex(entry => entry['id'] === model)
      const commit = index >= 0
        ? deepseekScope.set('models', models.map((entry, at) => {
          if (at !== index) return entry
          if (value === undefined) {
            const rest = { ...entry }
            delete rest['contextWindow']
            return rest
          }
          return { ...entry, contextWindow: value }
        }))
        : deepseekScope.set('defaultContextWindow', value === undefined ? DEEPSEEK_DEFAULT_WINDOW : value)
      commit.then(done, done)
      return
    }
    const next = structuredClone(providers)
    const entry = piModelEntry(next, provider, model)
    if (entry === undefined) {
      setBusy(false)
      setDraft(null)
      return
    }
    if (value === undefined) delete entry['contextWindow']
    else entry['contextWindow'] = value
    piAiScope.set('providers', next).then(done, done)
  }

  /** Validate and commit the custom input; empty clears. */
  const applyCustom = (): void => {
    if (editing === null) return
    const trimmed = raw.trim()
    if (trimmed === '') {
      setError(null)
      commitWindow(editing.provider, editing.model, undefined)
      return
    }
    const validation = validateContextWindow(trimmed)
    if (!validation.ok) {
      setError(t(validation.reason === 'integer' ? 'input.context.integer' : 'input.context.range'))
      return
    }
    setError(null)
    commitWindow(editing.provider, editing.model, validation.value)
  }

  const openEditor = (provider: string, model: string): void => {
    setEditing({ provider, model, kind: 'context' })
    setDraft(null)
    setCustom(false)
    setRaw('')
    setError(null)
  }

  /** Toggle one line's inline effort slider (the ex-select). */
  const toggleEffortEditor = (provider: string, model: string): void => {
    setEditing(previous =>
      previous !== null && previous.provider === provider && previous.model === model && previous.kind === 'effort'
        ? null
        : { provider, model, kind: 'effort' })
  }

  const toggleProvider = (provider: string): void => {
    setExpanded(previous => {
      const next = new Set(previous)
      if (next.has(provider)) next.delete(provider)
      else next.add(provider)
      return next
    })
  }

  const chooseModel = (provider: string, model: string): void => {
    if (busy || directory === undefined) return
    setBusy(true)
    directory.select({ provider, model })
      .then(() => { setBusy(false); close() })
      .catch(() => { setBusy(false) })
  }

  /**
   * Commit one model line's reasoning effort; empty string = provider default
   * (omit the field). The slider/chip update optimistically and stay enabled:
   * `directory.select` is a background confirmation, not a blocking modal
   * operation. A failed write rolls the local intent back (unless a newer pick
   * already won) and surfaces the panel toast.
   */
  const chooseEffort = (provider: string, model: string, effort: string): void => {
    if (busy || directory === undefined) return
    const next = effort === '' ? undefined : effort
    const previous = selectedEffort
    setSelectedEffort(next)
    effortSeqRef.current += 1
    const seq = effortSeqRef.current
    directory.select({ provider, model, ...(effort === '' ? {} : { reasoningEffort: effort }) })
      .catch(() => {
        if (effortSeqRef.current !== seq) return
        setSelectedEffort(previous)
        reportFailure(`${t('panel.team.failed')}${effortName(next ?? previous ?? '')}`)
      })
  }

  /**
   * Write one model line's thumb override into the whole `sliderThumbByModel`
   * map (`null` removes the key → auto). Optimistic: the picker and thumb
   * update at once; a failed/refused write drops the overlay (back to the
   * snapshot) and reports through the panel toast. Only the latest pick's
   * settlement may clear the overlay.
   */
  const writeModelThumb = (provider: string, model: string, thumb: SliderThumbId | null): void => {
    if (!thumbWritable || tlScope === undefined) return
    const key = thumbOverrideKey(provider, model)
    const next: SliderThumbOverrideMap = { ...(pendingThumbs ?? thumbOverrides) }
    if (thumb === null) delete next[key]
    else next[key] = thumb
    const seq = thumbSeqRef.current + 1
    thumbSeqRef.current = seq
    setPendingThumbs(next)
    void setWithRetry(tlScope, 'sliderThumbByModel', next).then((result) => {
      if (thumbSeqRef.current !== seq) return
      setPendingThumbs(null)
      if (!result.ok) reportFailure(t('saveFailed'))
    })
  }

  const triggerLabel = current?.name ?? state.current?.model ?? t('model.panel.choose')

  const currentReasoning = current?.model.reasoning
  // Issue #5: the chip shows the USER intent, never the masked wire level the
  // scheduler last sent alone. Chain: this mount's explicit pick > a merged
  // value that IS `auto` (a persisted pending auto survives while it differs
  // from the resolved level) > the configured default when the model
  // advertises the mask > the directory's merged value. When the intent is
  // the mask, the step's resolved level rides along as a secondary hint.
  const resolvedEffort = state.current?.reasoningEffort
  /**
   * Issue #11: what the last request ACTUALLY carried.
   *
   * `resolvedEffort` above is the host's `modelSelection.next` — the user's
   * intent — so with `auto` picked it stays `'auto'` and the `→ level` hint
   * could never appear. The projection's `lastEffective` is the committed
   * header's resolved level. Fall back to `resolvedEffort` for hosts without the
   * projection so a non-auto pick keeps its previous hint behaviour.
   */
  const actualEffort = lastEffectiveEffort ?? resolvedEffort
  const autoAdvertised = currentReasoning?.efforts.some(effort => effort.id === 'auto') === true
  const intentEffort = selectedEffort
    ?? (resolvedEffort === 'auto' || (autoAdvertised && configLevel === 'auto')
      ? 'auto'
      : resolvedEffort ?? currentReasoning?.defaultEffort)
  const effortName = (id: string): string =>
    currentReasoning?.efforts.find(level => level.id === id)?.name ?? id
  const effortLabel = currentReasoning === undefined
    ? undefined
    : intentEffort === undefined
      ? t('input.effort.default')
      : effortName(intentEffort)
  const resolvedHint = currentReasoning !== undefined
    && intentEffort === 'auto'
    && actualEffort !== undefined
    && actualEffort !== 'auto'
    ? `→ ${effortName(actualEffort)}`
    : undefined

  // Opt-in model-button ring (`sliderModelRing`): color = the current stop's
  // palette color. Empty custom stops borrow the active theme's stops; the
  // default (ring off) leaves the trigger style untouched.
  const ringOn = sliderAppearance.sliderModelRing
  const ringStops = currentReasoning === undefined ? [] : orderEffortsForSlider(currentReasoning.efforts)
  const ringIndex = ringStops.length <= 1 ? 0 : nearestEffortStopIndex(ringStops, intentEffort)
  const ringFraction = ringStops.length <= 1 ? 0 : ringIndex / (ringStops.length - 1)
  const ringTheme = resolveTheme(sliderAppearance.sliderTheme)
  const ringPalette = resolveSliderPalette(ringTheme.palette, sliderAppearance) ?? ringTheme.palette
  const ringColor = paletteColorAt(ringPalette, ringFraction)
  const triggerStyleFor: CSSProperties = ringOn
    ? { ...triggerStyle, boxShadow: `0 0 0 2px ${ringColor}, 0 0 10px ${ringColor}` }
    : triggerStyle

  return (
    <div ref={rootRef} style={rootStyle}>
      <button
        type="button"
        style={triggerStyleFor}
        data-model-ring={ringOn ? 'on' : 'off'}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('model.panel.choose')}
        title={state.current === null ? triggerLabel : `${state.current.provider}/${triggerLabel}`}
        onClick={() => { if (open) close(); else { setOpen(true); setError(null) } }}
      >
        <span style={triggerNameStyle}>{triggerLabel}</span>
        {effortLabel !== undefined && <span style={triggerEffortStyle}>{effortLabel}</span>}
        {resolvedHint !== undefined && <span style={triggerEffortStyle}>{resolvedHint}</span>}
        <span style={chevronStyle}>{open ? '▲' : '▼'}</span>
      </button>
      {/* The context-capacity check ring: user-placed to the RIGHT of the
          model selector. Lives inside the seat this panel owns, so the
          position is exact. Capacity falls back to the ACTIVE model's
          declared window when the pressure projection carries none. */}
      {showContextRing && <ContextRing contextWindowFallback={activeWindow} t={t} />}
      {open
        ? (
          <>
            <div style={backdropStyle} onClick={close} />
            <div style={popStyle} role="dialog" aria-label={t('model.panel.choose')}>
              {showSearch && (
                <input
                  type="text"
                  value={query}
                  placeholder={t('panel.search.placeholder')}
                  aria-label={t('panel.search.placeholder')}
                  style={{ ...inputStyle, width: '100%', boxSizing: 'border-box', margin: '2px 0 6px' }}
                  onChange={event => setQuery(event.currentTarget.value)}
                />
              )}
              <div style={modelsStyle}>
                {directory === undefined && (
                  <div style={statusStyle}>{t('model.panel.unavailable')}</div>
                )}
                {directory !== undefined && state.status === 'loading' && state.groups.length === 0 && (
                  <div style={statusStyle}>{t('model.panel.loading')}</div>
                )}
                {directory !== undefined && visibleGroups.map(group => {
                  const isExpanded = needle !== '' || expanded.has(group.id)
                  const name = group.name ?? group.label ?? group.id
                  const activeModel = state.current?.provider === group.id ? state.current.model : undefined
                  return (
                    <section key={group.id}>
                      <button
                        type="button"
                        style={providerToggleStyle}
                        aria-expanded={isExpanded}
                        onClick={() => toggleProvider(group.id)}
                      >
                        <span style={providerNameStyle}>{name}</span>
                        <span style={providerMetaStyle}>{group.models.length}</span>
                        <span style={chevronStyle}>{isExpanded ? '▼' : '▶'}</span>
                      </button>
                      {isExpanded && group.models.map(model => {
                        const active = activeModel === model.id
                        const lineWritable = writableLine(group.id, model.id)
                        const lineWindow = windowOf(group.id, model.id)
                        const isContextEditing = editing !== null
                          && editing.provider === group.id
                          && editing.model === model.id
                          && editing.kind === 'context'
                        const isEffortEditing = editing !== null
                          && editing.provider === group.id
                          && editing.model === model.id
                          && editing.kind === 'effort'
                        // The active line shows the optimistic intent first so the
                        // slider/chip never blink back to the previous stop while
                        // `directory.select` is still in flight.
                        const lineEffort = active
                          ? intentEffort ?? model.reasoning?.defaultEffort
                          : model.reasoning?.defaultEffort
                        // Slider stops adapt to the model's advertised efforts;
                        // `auto` (when the directory masks it in) sits leftmost.
                        const lineStops = model.reasoning === undefined
                          ? []
                          : orderEffortsForSlider(model.reasoning.efforts)
                        const lineModel = { provider: group.id, modelId: model.id, modelName: model.name }
                        const lineThumb = resolveThumb(sliderAppearance.sliderThumb, lineModel, effectiveThumbs)
                        const lineEffortName = lineEffort === undefined
                          ? t('input.effort.default')
                          : lineStops.find(stop => stop.id === lineEffort)?.name ?? lineEffort
                        return (
                          <div key={group.id + ':' + model.id} style={active ? modelRowActiveStyle : modelRowStyle}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={active}
                              style={modelPickStyle}
                              disabled={busy}
                              onClick={() => chooseModel(group.id, model.id)}
                            >
                              <span style={modelCopyStyle}>
                                <span style={modelNameStyle}>{model.name}</span>
                              </span>
                              {active && <span style={checkStyle} aria-hidden="true">✓</span>}
                            </button>
                            {(model.reasoning?.efforts.length ?? 0) > 0 && (
                              <span
                                role="button"
                                tabIndex={0}
                                aria-label={t('input.effort.title')}
                                title={t('input.effort.title')}
                                aria-expanded={isEffortEditing}
                                style={effortChipStyle}
                                onClick={event => {
                                  event.stopPropagation()
                                  if (!busy) toggleEffortEditor(group.id, model.id)
                                }}
                                onKeyDown={event => {
                                  if (event.key !== 'Enter' && event.key !== ' ') return
                                  event.preventDefault()
                                  event.stopPropagation()
                                  if (!busy) toggleEffortEditor(group.id, model.id)
                                }}
                              >
                                {lineEffortName}
                              </span>
                            )}
                            {isEffortEditing && model.reasoning !== undefined && (
                              <div style={effortEditorStyle} onClick={event => event.stopPropagation()}>
                                <div style={effortHeaderStyle}>
                                  <span style={labelStyle}>{t('input.effort.title')}</span>
                                  {model.reasoning.defaultEffort !== undefined && (
                                    <button
                                      type="button"
                                      disabled={busy}
                                      aria-label={t('input.effort.reset')}
                                      title={t('input.effort.reset')}
                                      style={actionButtonStyle}
                                      onClick={event => {
                                        event.stopPropagation()
                                        const target = model.reasoning?.defaultEffort
                                        if (target !== undefined) chooseEffort(group.id, model.id, target)
                                      }}
                                    >
                                      ↺
                                    </button>
                                  )}
                                </div>
                                <EffortSlider
                                  stops={lineStops}
                                  value={lineEffort}
                                  theme={sliderAppearance.sliderTheme}
                                  effect={sliderAppearance.sliderEffect}
                                  appearance={sliderAppearance}
                                  thumb={lineThumb}
                                  disabled={busy}
                                  onCommit={id => chooseEffort(group.id, model.id, id)}
                                  t={t}
                                />
                                <ModelThumbPicker
                                  effectiveThumb={lineThumb}
                                  override={effectiveThumbs[thumbOverrideKey(group.id, model.id)]}
                                  isDeepseek={isDeepseekModel(lineModel)}
                                  disabled={busy || !thumbWritable}
                                  onPick={thumb => writeModelThumb(group.id, model.id, thumb)}
                                  t={t}
                                />
                              </div>
                            )}
                            <span
                              role="button"
                              tabIndex={0}
                              aria-label={t('input.context.title')}
                              title={lineWritable
                                ? t('input.context.globalHint')
                                : t('model.panel.noTarget')}
                              style={lineWritable && !busy ? chipStyle : chipDisabledStyle}
                              onClick={event => {
                                event.stopPropagation()
                                if (!lineWritable || busy) return
                                if (isContextEditing) { setEditing(null); return }
                                openEditor(group.id, model.id)
                              }}
                              onKeyDown={event => {
                                if (event.key !== 'Enter' && event.key !== ' ') return
                                event.preventDefault()
                                event.stopPropagation()
                                if (!lineWritable || busy) return
                                openEditor(group.id, model.id)
                              }}
                            >
                              {lineWindow === undefined
                                ? t('input.context.unset')
                                : formatContextWindow(lineWindow)}
                            </span>
                            {isContextEditing && (
                              <div style={editorRowStyle}>
                                <span style={labelStyle} title={t('input.context.globalHint')}>
                                  {t('model.panel.window')}
                                </span>
                                <input
                                  type="range"
                                  min={0}
                                  max={CONTEXT_WINDOW_PRESETS.length - 1}
                                  step={1}
                                  value={draft ?? stopIndexOf(lineWindow)}
                                  disabled={busy}
                                  aria-label={t('input.context.title')}
                                  style={sliderStyle}
                                  onChange={event => { setDraft(Number(event.currentTarget.value)) }}
                                  onPointerUp={() => {
                                    if (draft === null) return
                                    commitWindow(group.id, model.id, CONTEXT_WINDOW_PRESETS[draft]?.value)
                                  }}
                                  onKeyUp={() => {
                                    if (draft === null) return
                                    commitWindow(group.id, model.id, CONTEXT_WINDOW_PRESETS[draft]?.value)
                                  }}
                                />
                                <span style={valueStyle}>
                                  {draft === null
                                    ? lineWindow === undefined ? t('input.context.unset') : formatContextWindow(lineWindow)
                                    : formatContextWindow(CONTEXT_WINDOW_PRESETS[draft]?.value ?? 0)}
                                </span>
                                {custom
                                  ? (
                                    <>
                                      <input
                                        type="text"
                                        inputMode="numeric"
                                        value={raw}
                                        disabled={busy}
                                        placeholder={t('input.context.customPlaceholder')}
                                        aria-label={t('input.context.customPlaceholder')}
                                        style={inputStyle}
                                        onChange={event => { setRaw(event.currentTarget.value) }}
                                        onKeyDown={event => { if (event.key === 'Enter') applyCustom() }}
                                      />
                                      <button
                                        type="button"
                                        disabled={busy}
                                        style={actionButtonStyle}
                                        onClick={applyCustom}
                                      >
                                        {t('input.context.apply')}
                                      </button>
                                    </>
                                  )
                                  : (
                                    <>
                                      <button
                                        type="button"
                                        disabled={busy}
                                        aria-label={t('input.context.custom')}
                                        title={t('input.context.custom')}
                                        style={actionButtonStyle}
                                        onClick={() => { setCustom(true); setError(null) }}
                                      >
                                        ⋯
                                      </button>
                                      <button
                                        type="button"
                                        disabled={busy || lineWindow === undefined}
                                        style={{
                                          ...actionButtonStyle,
                                          opacity: lineWindow === undefined ? 0.55 : 1,
                                        }}
                                        onClick={() => {
                                          setDraft(null)
                                          setError(null)
                                          commitWindow(group.id, model.id, undefined)
                                        }}
                                      >
                                        {t('input.context.clear')}
                                      </button>
                                    </>
                                  )}
                                {error !== null && <span style={errorStyle}>{error}</span>}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </section>
                  )
                })}
                {directory !== undefined && state.status !== 'loading' && state.groups.length === 0 && (
                  <div style={statusStyle}>{t('model.panel.empty')}</div>
                )}
                {directory !== undefined && needle !== '' && visibleGroups.length === 0 && state.groups.length > 0 && (
                  <div style={statusStyle}>{t('model.panel.empty')}</div>
                )}
              </div>
              {/* The agent-team collaboration row: a fixed footer under the
                  scrolling model list (above the error banner), so it stays
                  reachable while the list scrolls. It owns its visibility
                  gate and its top divider — `popStyle` stays untouched. */}
              <TeamModeRow
                sessionId={sessionId}
                locked={locked}
                team={team}
                useProjection={useProjection}
                useSession={useSession}
                useSessions={useSessions}
                t={t}
              />
              {/* The subagent delegation limits row: same fixed footer, right
                  below the agent-team row; it owns its capability gate. */}
              <SubagentLimitsRow
                scope={subagentScope}
                locked={locked}
                t={t}
                reportFailure={reportFailure}
              />
              {toast !== null && (
                <div key={toast.seq} role="status" data-model-toast={toast.seq} style={toastStyle}>
                  {toast.text}
                </div>
              )}
              {directory !== undefined && state.error !== null && <div style={errorBannerStyle} role="status">{state.error}</div>}
            </div>
          </>
        )
        : null}
    </div>
  )
}

export default ModelPanel
