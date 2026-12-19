/**
 * Thinking-levels settings card — the family settings tab face of the
 * dsh-thinking-levels plugin.
 *
 * The card binds this plugin's entry config through the `configForms` cordis
 * service and renders its fields: the level picker
 * (off / on / minimal / low / medium / high / xhigh / max / auto) plus the
 * scheduler toggles. Every change commits immediately through the scope (no
 * staged form): the decision is read per model request, so a committed change
 * applies to the next request without a restart.
 *
 * Below the scheduler rows, a "model capabilities" block edits the
 * `llm-pi-ai` namespace directly (read + write through the same settings
 * transport), borrowing dsh-thinking-effort's presentation: providers group
 * their models, each model row shows capability badges and expands into a
 * per-level editor where a level is ticked and its gateway wire value entered
 * (e.g. `high` → `ultra`); `off` left empty means "do not send". A search box
 * filters models and one-click presets apply official/generic level sets to
 * every thinking model.
 *
 * Kept dependency-free beyond react: the scopes are subscribed with
 * `useSyncExternalStore`, and the controls are plain HTML so the client bundle
 * needs no CSS modules and no primitives value import.
 */
import { useCallback, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, JSX } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import type { SettingsScope } from './scope-face.ts'
import type { EffortId } from '../thinking-level.ts'
import type { PricingPolicy } from '../price-catalog.ts'
import { CONTEXT_WINDOW_PRESETS, formatContextWindow, validateContextWindow } from '../context-window.ts'
import { contextWindowOf, deepseekSectionOf, DEEPSEEK_DEFAULT_WINDOW } from './model-panel.tsx'
import type { ThinkingLevelsConfig } from '../index.ts'
import { GuidePanel, GuideRestartButton, guideSteps, isGuideSkipped } from './guide.tsx'
import { THINKING_GUIDE_STEPS } from './guide-steps.ts'
import { mountStarRow } from './star-row-copy.ts'
import { EffortSyncSection } from './effort-sync-ui.tsx'
import { SamplingSection, resolveSamplingEntry, samplingOf, type SamplingEntry } from './sampling-ui.tsx'
import { CompactionPolicySection } from './compaction-policy-ui.tsx'
import { SliderAppearanceCard } from './appearance-card.tsx'
import type { SliderAppearanceField } from './appearance-card.tsx'
import type { SliderEffectId, SliderParticleShapeId, SliderThemeId, SliderThumbId, SliderTicksId } from '../slider-appearance.ts'
import { suggestedEffortsFor, type SuggestionMiss, type TierSuggestion } from '../model-effort-catalog.ts'

/** One injected face: the plugin's own scope plus the llm-pi-ai namespace scope. */
export interface ThinkingLevelsCardInjected {
  scope: SettingsScope<ThinkingLevelsConfig>
  /** The `llm-pi-ai` settings namespace, read and written for model capabilities. */
  piAiScope: SettingsScope<unknown>
  /**
   * The openai-completions transport's section (`llm-openai-completions`):
   * read for the per-route takeover state, written by the route-head takeover
   * checkbox (`enabled` + the manual `providers` list). Absent face = the
   * transport is not composed; the checkbox then renders disabled.
   */
  ocScope?: SettingsScope<unknown>
  /**
   * The `llm-deepseek` section: with the seat takeover off (4.4.0 default)
   * the official-model context editor lives on this card instead of the
   * ModelPanel lines. Absent on hosts without the namespace.
   */
  deepseekScope?: SettingsScope<unknown>
  /**
   * The `dsh-compaction-basic` section (N6): read for the `modelPolicies`
   * surface, written for per-model compaction thresholds. Absent (or no
   * `modelPolicies` key) → the compaction section renders nothing.
   */
  compactionScope?: SettingsScope<unknown>
}

/** Full props: locale seat + the injected scopes. */
export type ThinkingLevelsCardProps = PropsLocale<'thinking-levels'> & ThinkingLevelsCardInjected

/** The user-facing levels, in picker order: eight standard levels plus the auto scheduler sentinel. */
const EFFORT_OPTIONS: readonly EffortId[] = [
  'off', 'on', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'auto',
]

/** Subagent tier choices: the effort levels plus the `inherit` default (N5). */
const SUBAGENT_OPTIONS: readonly (EffortId | 'inherit')[] = ['inherit', ...EFFORT_OPTIONS]

/** 计价兜底档，in picker order：缺省 estimate（典型价估算，未校准仅供参考）。 */
const PRICING_OPTIONS: readonly PricingPolicy[] = [
  'estimate', 'cn', 'global', 'custom', 'off',
]

/**
 * The levels the capability editor offers. This is the llm-pi-ai
 * `reasoningEfforts` table-key space — pi-ai's fixed seven levels (schema
 * rejects any other key). `on` (the enable-thinking toggle) is a selector /
 * injection-level concept, expressed here by the `off` + `high` pair
 * (enable_thinking false/true), so it has no table key of its own.
 */
const CAPABILITY_LEVELS: readonly EffortId[] = [
  'off', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max',
] as const

/** One-click presets, mirroring dsh-thinking-effort: official DeepSeek style and a generic set. */
const PRESETS: readonly { key: 'official' | 'generic'; levels: Record<string, unknown> }[] = [
  { key: 'official', levels: { off: null, high: 'high', max: 'max' } },
  { key: 'generic', levels: { off: null, low: 'low', medium: 'medium', high: 'high' } },
]

/** The wire thinking formats offered (llm-pi-ai's nameable set, incl. qwen-chat-template). */
const THINKING_FORMATS = [
  'openai', 'deepseek', 'openrouter', 'together', 'zai', 'qwen',
  'qwen-chat-template', 'string-thinking', 'ant-ling',
] as const

/* ── shared row styling (inline; keeps the client bundle CSS-free) ──────── */

const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '6px 0',
  fontSize: '13px',
  lineHeight: '20px',
}

const labelStyle: CSSProperties = { margin: 0, color: 'var(--dsw-alias-label-primary)' }

/** Native form controls (the select's dropdown popup) follow the root
 * `color-scheme`, which the host's ThemePresenter writes on every theme change
 * (`ui-layout/theme-presenter.ts`) since 0.1.0-rc.8. Never freeze a scheme here:
 * a value computed once at bundle eval goes stale on the first theme or skin
 * switch and repaints the popup in the wrong palette. */
const controlStyle: CSSProperties = {
  // `bg-layer-3` exists on every supported shell with a light and a dark value;
  // the translucent fallback only covers a host that lost the token entirely.
  background: 'var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.12))',
  color: 'var(--dsw-alias-label-primary, inherit)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '4px',
  padding: '3px 8px',
  fontSize: '13px',
}

const sectionStyle: CSSProperties = {
  marginTop: '14px',
  paddingTop: '12px',
  borderTop: '1px solid var(--dsw-alias-border-l2)',
}

const fieldStyle: CSSProperties = { display: 'flex', flexDirection: 'column', gap: '4px' }

const fieldLabelStyle: CSSProperties = { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-tertiary)' }

const hintStyle: CSSProperties = { margin: '6px 0 0', fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-tertiary)' }

/** Provider group shell: an outlined row grouping its models. */
const providerStyle: CSSProperties = {
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '8px',
  margin: '8px 0 0',
  overflow: 'hidden',
}

const providerHeadStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '7px 10px',
  background: 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.06))',
}

const providerNameStyle: CSSProperties = {
  margin: 0,
  flex: '1 1 auto',
  minWidth: 0,
  fontFamily: 'var(--ds-font-family-code, monospace)',
  fontSize: '12px',
  lineHeight: '18px',
  fontWeight: 600,
  color: 'var(--dsw-alias-label-primary)',
  overflowWrap: 'anywhere',
}

const providerBadgeStyle: CSSProperties = {
  margin: 0,
  fontSize: '10px',
  lineHeight: '16px',
  color: 'var(--dsw-alias-label-tertiary)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '4px',
  padding: '0 5px',
  whiteSpace: 'nowrap',
}

const iconButtonStyle: CSSProperties = {
  background: 'none',
  border: 'none',
  color: 'var(--dsw-alias-label-tertiary)',
  cursor: 'pointer',
  padding: '2px 4px',
  display: 'inline-flex',
  alignItems: 'center',
}

/** One model row inside a provider group. */
const modelRowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '7px 10px',
  borderTop: '1px solid var(--dsw-alias-border-l2)',
}

const modelIdStyle: CSSProperties = {
  margin: 0,
  flex: '1 1 auto',
  minWidth: 0,
  fontFamily: 'var(--ds-font-family-code, monospace)',
  fontSize: '12px',
  lineHeight: '18px',
  color: 'var(--dsw-alias-label-secondary)',
  overflowWrap: 'anywhere',
}

/** Capability badge chips (text / image / context). */
const badgeStyle: CSSProperties = {
  fontSize: '10px',
  lineHeight: '16px',
  color: 'var(--dsw-alias-label-tertiary)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '4px',
  padding: '0 5px',
  whiteSpace: 'nowrap',
}

/** The per-level editor grid: one row per level with a toggle, a label and a wire input. */
const levelRowStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'auto 92px minmax(0, 1fr)',
  alignItems: 'center',
  gap: '8px',
  padding: '4px 0',
  fontSize: '13px',
}

const levelNameStyle: CSSProperties = { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-secondary)' }

const wireInputStyle: CSSProperties = {
  background: 'var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.12))',
  color: 'var(--dsw-alias-label-primary)',
  border: '1px solid var(--dsw-alias-border-l2)',
  borderRadius: '4px',
  padding: '3px 8px',
  fontSize: '12px',
  width: '100%',
  boxSizing: 'border-box',
}

/* ── helpers over the llm-pi-ai user layer ─────────────────────────────── */

/** A row's `reasoningEfforts` as stored in the user layer. */
function effortsOf(model: Record<string, unknown>): false | Record<string, unknown> | undefined {
  const value = model['reasoningEfforts']
  if (value === false) return false
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return undefined
}

/**
 * Build a `reasoningEfforts` table from a level→wire draft. `off` maps to
 * `null` (omit the reasoning option → enable_thinking false) unless the user
 * typed a wire value; every other ticked level keeps its typed wire value.
 * pi-ai rejects a table offering nothing beyond `off`, so a selection of only
 * `off` falls back to the default `high` level.
 */
function effortTableOf(draft: Record<string, string | null>): Record<string, unknown> {
  const table: Record<string, unknown> = {}
  for (const level of CAPABILITY_LEVELS) {
    const wire = draft[level]
    if (wire === undefined || wire === null) continue
    const trimmed = typeof wire === 'string' ? wire.trim() : ''
    if (level === 'off') table[level] = trimmed === '' ? null : trimmed
    else if (trimmed !== '') table[level] = trimmed
  }
  if (Object.keys(table).length === 0 || Object.keys(table).every(level => table[level] === null)) {
    return { ...table, high: 'high' }
  }
  return table
}

/**
 * Locale key for a suggestion refusal: why the auto-apply button is disabled.
 * Each reason gets its own sentence — "no effort support" and "unrecognized"
 * are different answers and must not collapse into one vague label.
 */
function suggestedMissKey(reason: SuggestionMiss): string {
  switch (reason) {
    case 'unrecognized': return 'card.capabilities.suggestedUnrecognized'
    case 'low-confidence': return 'card.capabilities.suggestedLowConfidence'
    case 'toggle-only': return 'card.capabilities.suggestedToggle'
    case 'no-effort': return 'card.capabilities.suggestedNoEffort'
  }
}

/** Whether a row declares `compat.supportsReasoningEffort` (the wire sends reasoning_effort). */function supportsEffortOf(model: Record<string, unknown>): boolean {
  const compat = model['compat']
  if (typeof compat !== 'object' || compat === null || Array.isArray(compat)) return false
  return (compat as Record<string, unknown>)['supportsReasoningEffort'] === true
}

/** Patch one row's `compat` object, merging rather than replacing sibling fields. */
function patchCompat(
  row: Record<string, unknown>,
  patch: (compat: Record<string, unknown>) => void,
): void {
  const compat = typeof row['compat'] === 'object' && row['compat'] !== null && !Array.isArray(row['compat'])
    ? { ...(row['compat'] as Record<string, unknown>) }
    : {}
  patch(compat)
  if (Object.keys(compat).length === 0) delete row['compat']
  else row['compat'] = compat
}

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

/** Whether a route-level profile declares `compat.supportsDeveloperRole: false`. */
function developerRoleDisabledOf(profile: unknown): boolean {
  if (typeof profile !== 'object' || profile === null) return false
  const compat = (profile as Record<string, unknown>)['compat']
  if (typeof compat !== 'object' || compat === null || Array.isArray(compat)) return false
  return (compat as Record<string, unknown>)['supportsDeveloperRole'] === false
}

/**
 * Whether the transport currently takes this route over: its master switch on,
 * the route in its manual providers list, AND servable — the route's llm-pi-ai
 * provider profile must carry a provider-level `baseURL`, mirroring the
 * transport-side `isTransportServable` judgment (pi-ai builtin catalog routes
 * and third-party `registerAdapter` routes are NOT servable here). FAIL-CLOSED:
 * without the providers table servability cannot be verified → not taken over.
 */
function takeoverActiveOf(
  section: { enabled?: unknown; providers?: unknown },
  providerId: string,
  providers?: Record<string, unknown>,
): boolean {
  if (section.enabled !== true) return false
  if (!Array.isArray(section.providers) || !(section.providers as unknown[]).includes(providerId)) return false
  if (providers === undefined) return false // fail-closed: no data plane, no takeover
  const profile = providers[providerId]
  return typeof profile === 'object' && profile !== null
    && typeof (profile as { baseURL?: unknown }).baseURL === 'string'
    && ((profile as { baseURL: string }).baseURL).length > 0
}

/**
 * The transport's `extraInputs` dict ('provider/model' → modality list), from
 * its own section. The host llm-pi-ai schema caps a model row's `input` enum
 * at text|image, so video/audio declarations for omni models live here —
 * the taken-over transport unions them into the model's effective input.
 */
function extraInputsOf(section: { extraInputs?: unknown }): Record<string, string[]> {
  if (typeof section.extraInputs !== 'object' || section.extraInputs === null || Array.isArray(section.extraInputs)) return {}
  const out: Record<string, string[]> = {}
  for (const [key, value] of Object.entries(section.extraInputs as Record<string, unknown>)) {
    if (Array.isArray(value)) out[key] = value.filter((m): m is string => typeof m === 'string')
  }
  return out
}

/**
 * One settings write with a single self-heal retry. A false return means the
 * host refused the optimistic lock — and the client has ALREADY completed its
 * recover() (a fresh describe folded into the mirror) by the time resolve
 * lands, so an immediate second attempt carries a fresh revision: the machine
 * equivalent of the user's proven "click it twice" workaround.
 */
async function setWithRetry(scope: SettingsScope<unknown>, field: string, value: unknown): Promise<{ ok: boolean; retried: boolean }> {
  const ok1 = await scope.set(field, value).catch(() => false)
  if (ok1) return { ok: true, retried: false }
  await new Promise((resolve) => setTimeout(resolve, 350))
  const ok2 = await scope.set(field, value).catch(() => false)
  return { ok: ok2, retried: true }
}

/** One flattened capability entry: a provider's model at an array index. */
interface CapabilityEntry {
  providerId: string
  index: number
  model: Record<string, unknown>
  modelId: string
  /** The provider-level `compat`, applied to models that declare none (display parity). */
  providerCompat?: unknown
  /** The provider-level `defaultInput`, applied to models that declare none (display parity). */
  providerInput?: unknown[]
  /** The provider-level `api` (wire protocol): the host's compat gates differ per protocol. */
  providerApi?: unknown
}

/** The effective `compat` of an entry: its own `compat` merged over the provider-level `compat`. */
function compatOf(entry: CapabilityEntry): Record<string, unknown> {
  const base = typeof entry.providerCompat === 'object' && entry.providerCompat !== null
    ? entry.providerCompat as Record<string, unknown>
    : {}
  const own = entry.model['compat']
  return typeof own === 'object' && own !== null && !Array.isArray(own)
    ? { ...base, ...(own as Record<string, unknown>) }
    : base
}

/**
 * Whether this entry's wire protocol takes the model-level
 * openai-completions compat fields (`compat.thinkingFormat`,
 * `compat.supportsReasoningEffort`). The host llm-pi-ai gate (`COMPAT_GATES`)
 * offers them ONLY on openai-completions, and a MODEL-level write carrying one
 * on a Responses/Anthropic route fails the WHOLE providers payload
 * (`not configurable here`). An absent `api` keeps pi-ai's
 * openai-completions default, so the row stays editable.
 *
 * Scoped to the FIELD, never to thinking: the thinking DECLARATION
 * (`reasoningEfforts`) is protocol-neutral and stays editable everywhere — a
 * non-completions route merely must not carry the completions-only compat
 * fields alongside it (issue #6).
 * (exported for the gate's unit regression, issues #2/#6)
 */
export function completionsCompatConfigurable(entry: CapabilityEntry): boolean {
  return typeof entry.providerApi !== 'string' || entry.providerApi === 'openai-completions'
}

/**
 * The pre-#6 spelling of {@link completionsCompatConfigurable}, kept exported
 * because the 4.4.x line published it.
 * @deprecated use {@link completionsCompatConfigurable}.
 */
export const effortCompatConfigurable = completionsCompatConfigurable

/**
 * Write the Thinking checkbox's declaration onto ONE model row (the caller
 * hands the row inside its cloned providers payload). Protocol-aware on
 * purpose (issue #6):
 *
 * - `reasoningEfforts` is protocol-NEUTRAL: the host llm-pi-ai resolves it to
 *   `reasoning: true` + `thinkingLevelMap` for every wire protocol, and pi-ai
 *   then maps the levels natively (Anthropic thinking budget, Responses
 *   reasoning effort). Thinking is therefore declarable on all three protocol
 *   families — it is the prerequisite of the effort selector.
 * - the `off` wire value is where the protocols DIVERGE. `off: null` marks the
 *   level unsupported to pi-ai (`getSupportedThinkingLevels` drops it), which
 *   is the completions transport's "send nothing" toggle — fine there, but on
 *   a pi-ai-served route it would leave thinking un-turn-off-able. A
 *   non-completions route therefore keeps `off` SELECTABLE with the
 *   providers' own "no reasoning" token: Anthropic only needs it non-null
 *   (`thinking: {type:'disabled'}`), Responses sends `effort: 'none'`.
 * - the qwen `thinkingFormat` autofill is an openai-completions-ONLY compat
 *   field: writing it on a Responses/Anthropic route makes the host reject the
 *   whole providers payload, so it is skipped there and the format simply
 *   stays inherited.
 * @param entry - the capability entry whose provider protocol decides the gate.
 * @param row - the model row to mutate.
 * @param next - the new Thinking state.
 */
export function writeThinkingRow(
  entry: CapabilityEntry,
  row: Record<string, unknown>,
  next: boolean,
): void {
  if (!next) {
    // Thinking off: a non-reasoning model never takes an effort.
    row['reasoningEfforts'] = false
    return
  }
  // Thinking on: a table must exist so the wire drives enable_thinking /
  // reasoning_effort. Start from the persisted table or the default high
  // set; a toggle model (no effort) keeps supportsReasoningEffort false.
  const effortCapable = supportsEffortOf(row)
  const completions = completionsCompatConfigurable(entry)
  if (effortCapable) {
    row['reasoningEfforts'] = effortTableOf({ high: 'high' })
  } else if (completions) {
    row['reasoningEfforts'] = { off: null, high: 'high' }
  } else {
    row['reasoningEfforts'] = { off: 'none', high: 'high' }
  }
  // Toggle-style thinking models need the official qwen format so pi-ai
  // sends enable_thinking (early vLLM thinking models return no thinking
  // content without that flag, and reject reasoning_effort). Only fills
  // an absent format — an explicit choice is never clobbered — and only on
  // the one protocol whose compat takes the field.
  if (!effortCapable && completions) {
    patchCompat(row, (compat) => {
      if (compat['thinkingFormat'] === undefined) compat['thinkingFormat'] = 'qwen-chat-template'
    })
  }
}

/**
 * The two compat switches that exist ONLY on the openai-completions protocol.
 * Both are model-level writes; on any other protocol the host's
 * `resolveModelCompat` refuses the entry and fails the WHOLE providers payload
 * (`model "x" sets compat "…", but its api is "…", which does not take it`).
 */
export const THINKING_COMPAT_FIELDS = ['thinkingFormat', 'supportsReasoningEffort'] as const

/**
 * The openai-completions-only compat fields an entry's OWN model row still
 * carries while its route speaks another protocol — i.e. leftovers from a
 * version that offered those switches on every route (4.4.0–4.4.2), or a
 * hand-edited `cordis.yml`. They are a hard write blocker: the next save of
 * ANY model switch on this route fails wholesale until they are removed.
 *
 * This is the "split the force-written format out and check it" half of issue
 * #7: the fields are no longer offered on such routes, so what remains is
 * exactly this audit + one-click cleanup.
 * @param entry - the capability entry (model row + its route's protocol).
 * @returns the offending field names, in {@link THINKING_COMPAT_FIELDS} order.
 */
export function staleThinkingCompatFields(entry: CapabilityEntry): string[] {
  if (completionsCompatConfigurable(entry)) return []
  const own = entry.model['compat']
  if (typeof own !== 'object' || own === null || Array.isArray(own)) return []
  const compat = own as Record<string, unknown>
  return THINKING_COMPAT_FIELDS.filter(field => compat[field] !== undefined)
}

/**
 * Remove those leftovers from ONE model row, returning what was removed (empty
 * when the row was already clean, so the caller can skip the write). Sibling
 * compat fields survive; an emptied compat object is deleted rather than left
 * as `{}`.
 * @param entry - the capability entry whose protocol decides what is stale.
 * @param row - the model row to mutate.
 * @returns the removed field names.
 */
export function stripThinkingCompat(entry: CapabilityEntry, row: Record<string, unknown>): string[] {
  const removed = staleThinkingCompatFields({ ...entry, model: row })
  if (removed.length === 0) return []
  const own = row['compat'] as Record<string, unknown>
  const compat = { ...own }
  for (const field of removed) delete compat[field]
  if (Object.keys(compat).length === 0) delete row['compat']
  else row['compat'] = compat
  return removed
}

/** Flatten the user-layer providers into capability entries (models arrays only). */
function entriesOf(providers: Record<string, unknown>): CapabilityEntry[] {
  return Object.entries(providers).flatMap(([providerId, profile]) => {
    const raw = profile as Record<string, unknown>
    const models = raw['models']
    if (!Array.isArray(models)) return []
    const providerCompat = raw['compat']
    const providerInput = Array.isArray(raw['defaultInput']) ? raw['defaultInput'] as unknown[] : undefined
    return models.map((model, index) => ({
      providerId,
      index,
      model: (typeof model === 'object' && model !== null && !Array.isArray(model)
        ? model as Record<string, unknown>
        : {}),
      modelId: typeof model === 'object' && model !== null && typeof (model as Record<string, unknown>)['id'] === 'string'
        ? (model as Record<string, unknown>)['id'] as string
        : `#${index + 1}`,
      providerCompat,
      providerInput,
      providerApi: raw['api'],
    }))
  })
}

/** Human-readable capability summary of one entry (input modalities + declared context window). */
function summaryOf(entry: CapabilityEntry): { text: boolean; image: boolean; context: string | null } {
  // Modalities fall back to the provider-level `defaultInput` so a vision
  // gateway declared once on the route shows every model as vision, matching
  // llm-pi-ai's resolution and the adapter's runtime gate.
  const input = Array.isArray(entry.model['input'])
    ? entry.model['input'] as unknown[]
    : entry.providerInput
  const text = !Array.isArray(input) || input.length === 0 || input.includes('text')
  const image = Array.isArray(input) && input.includes('image')
  const contextWindow = entry.model['contextWindow']
  const context = typeof contextWindow === 'number' && Number.isFinite(contextWindow) && contextWindow > 0
    ? formatContextWindow(contextWindow)
    : null
  return { text, image, context }
}

/** A tiny inline chevron icon (no CSS modules). */
function ChevronIcon({ open }: { open: boolean }): JSX.Element {
  return (
    <svg
      width="12" height="12" viewBox="0 0 16 16" aria-hidden
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.16s' }}
    >
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Horizontal pill toggle: the real checkbox stays the a11y control (sr-only),
 * the drawn track/knob reflects `checked` — which the card feeds from its
 * optimistic overlay, so the pill flips the instant the user clicks and rolls
 * back on a refused write (same pendingTl contract as every other field).
 */
function PillToggle(props: {
  id: string
  checked: boolean
  disabled: boolean
  title?: string
  onChange: (next: boolean) => void
}): JSX.Element {
  const { id, checked, disabled, title, onChange } = props
  return (
    <label
      htmlFor={id}
      title={title}
      style={{ display: 'inline-flex', alignItems: 'center', cursor: disabled ? 'default' : 'pointer' }}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.currentTarget.checked)}
        style={{ position: 'absolute', width: 1, height: 1, margin: 0, opacity: 0, pointerEvents: 'none' }}
      />
      <span
        aria-hidden
        style={{
          display: 'inline-block',
          width: '36px',
          height: '20px',
          borderRadius: '999px',
          flex: '0 0 auto',
          position: 'relative',
          background: checked
            ? 'var(--dsw-alias-bg-control-primary, #4d6bfe)'
            : 'var(--dsw-alias-fill-input-primary, rgba(127,127,127,0.25))',
          border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.35))',
          transition: 'background 0.16s',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '1px',
            left: checked ? '17px' : '1px',
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
            transition: 'left 0.16s',
          }}
        />
      </span>
    </label>
  )
}

/**
 * The llm-pi-ai model-capability editor block (dsh-thinking-effort style:
 * provider groups, model rows with badges, per-level wire editors, search and
 * one-click presets).
 * @param scope - the `llm-pi-ai` namespace scope.
 * @param t - copy lookup.
 * @param readonly - whether writes are forbidden.
 * @returns the capabilities block, or a placeholder when nothing is configured.
 */
/**
 * The absent-transport snapshot: a module-level CONSTANT. `useSyncExternalStore`
 * requires getSnapshot to return a STABLE value — an inline fallback literal is
 * a new object on every call, and React spins an infinite update loop (#185)
 * the moment this block renders with no transport handle (the ready branch's
 * first-ever mount crash).
 */
const OC_ABSENT_SNAPSHOT = Object.freeze({
  status: 'unavailable' as const,
  value: undefined,
  revision: undefined,
  writable: false,
  base: undefined,
  user: undefined,
  mode: 'memory' as const,
})

function ModelCapabilities(props: {
  scope: SettingsScope<unknown>
  ocScope?: SettingsScope<unknown>
  /** The plugin's OWN settings scope (TL namespace): hosts the takeover master switch write. */
  tlScope?: SettingsScope<unknown>
  t: (key: string) => string
  readonly: boolean
}): JSX.Element {
  const { scope, ocScope, tlScope, t, readonly } = props
  // Stable subscription identities: inline lambdas make React resubscribe on
  // every render, and the host controller folds a fresh decoded snapshot into
  // its store on every subscribe — each resubscription would then look like a
  // store change and re-render forever.
  const subscribe = useCallback((listener: () => void) => scope.subscribe(listener), [scope])
  const getSnapshot = useCallback(() => scope.getSnapshot(), [scope])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)
  // The transport's live section: drives the per-route takeover checkbox.
  const ocSubscribe = useCallback(
    (listener: () => void) => ocScope?.subscribe(listener) ?? (() => {}),
    [ocScope],
  )
  const ocGetSnapshot = useCallback(
    () => (ocScope !== undefined ? ocScope.getSnapshot() : OC_ABSENT_SNAPSHOT),
    [ocScope],
  )
  const ocSnapshot = useSyncExternalStore(ocSubscribe, ocGetSnapshot)
  const ocSection = (ocSnapshot.status === 'ready' && typeof ocSnapshot.value === 'object' && ocSnapshot.value !== null
    ? ocSnapshot.value
    : {}) as { enabled?: unknown; providers?: unknown; extraInputs?: unknown; sampling?: unknown }
  const ocWritable = ocSnapshot.status === 'ready' && ocSnapshot.writable && !readonly
  // Optimistic overlay (plan tl-write-immediacy §B): pending values shadow the
  // snapshots until their write settles. resolve(true) implies the client has
  // already accepted the new mirror view, so clearing the pending entry then
  // is gap-free; resolve(false) rolls the overlay back AND surfaces the error
  // banner. Optimistic writes deliberately do NOT touch `busy` — a 350ms
  // grey-out would defeat the instant-flip this overlay exists for.
  const [pendingOc, setPendingOc] = useState<Partial<{ enabled: boolean; providers: string[]; extraInputs: Record<string, string[]>; sampling: Record<string, SamplingEntry> }>>({})
  const [pendingPi, setPendingPi] = useState<Record<string, unknown> | undefined>(undefined)
  const [writeError, setWriteError] = useState<string | null>(null)
  const viewOc = { ...ocSection, ...pendingOc } as { enabled?: unknown; providers?: unknown; extraInputs?: unknown; sampling?: unknown }
  const unavailable = snapshot.status === 'unavailable'
  const providers = snapshot.status === 'ready' ? providersOf(snapshot) : {}
  // H1: the overlay must sit at the SOURCE of the model-row derivation chain —
  // thinking / vision / effort / context all flow from entriesOf(...).
  const viewProviders = { ...providers, ...pendingPi }
  // Every llm-pi-ai provider is listed with its models — no list gating: the
  // official compat surface (dsh ≥ rc.8) means pi-ai serves every route
  // natively, so each model is editable right here.
  const allEntries = entriesOf(viewProviders)

  // UI-only state: provider/model expansion, the wire drafts, and the query.
  const [query, setQuery] = useState('')
  const [expandedProviders, setExpandedProviders] = useState<Record<string, boolean>>({})
  const [expandedModels, setExpandedModels] = useState<Record<string, boolean>>({})
  const [drafts, setDrafts] = useState<Record<string, Record<string, string | null>>>({})
  // `busy` has no writer by design (see the optimistic-write note above) —
  // every write path is optimistic with its own inline rollback, so the
  // disabled states below are currently pure `readonly` mirrors.
  const [busy] = useState(false)
  const [contextRaw, setContextRaw] = useState<Record<string, string>>({})
  const [contextError, setContextError] = useState<Record<string, string>>({})

  const entryKey = (entry: CapabilityEntry): string => `${entry.providerId}\u0000${entry.index}`

  /** Commit one patch over the user-layer providers (optimistic + self-heal retry). */
  const commitProviders = (mutate: (current: Record<string, unknown>) => Record<string, unknown>): void => {
    if (snapshot.status !== 'ready' || readonly) return
    const next = mutate(structuredClone(viewProviders))
    setPendingPi(next)
    void setWithRetry(scope, 'providers', next).then(({ ok }) => {
      setPendingPi(undefined)
      if (!ok) setWriteError(t('card.writeError'))
    })
  }

  /** Toggle the route-level official compat flag: unchecked = inherit (unset). */
  const toggleDeveloperRole = (providerId: string, next: boolean): void => {
    commitProviders((current) => {
      const profile = current[providerId] as Record<string, unknown> | undefined
      if (profile === undefined) return current
      const compat = typeof profile['compat'] === 'object' && profile['compat'] !== null && !Array.isArray(profile['compat'])
        ? { ...(profile['compat'] as Record<string, unknown>) }
        : {}
      if (next) compat['supportsDeveloperRole'] = false
      else delete compat['supportsDeveloperRole']
      if (Object.keys(compat).length === 0) delete profile['compat']
      else profile['compat'] = compat
      return current
    })
  }

  /**
   * Toggle the per-route third-party takeover. Ownership split (plan §D): this
   * checkbox writes MEMBERSHIP only — `OC.enabled`'s sole writer is the host
   * mirror of TL's `takeover` master. Checking a route while the master is off
   * lights the master through ONE TL-namespace write instead of the old direct
   * OC.enabled write that used to fight the mirror and bounce the checkbox.
   */
  const toggleTakeover = (providerId: string, next: boolean): void => {
    if (ocScope === undefined || !ocWritable) return
    const currentProviders = Array.isArray(viewOc.providers)
      ? (viewOc.providers as unknown[]).filter((id): id is string => typeof id === 'string')
      : []
    const providers = next
      ? [...new Set([...currentProviders, providerId])]
      : currentProviders.filter((id) => id !== providerId)
    setPendingOc((cur) => ({ ...cur, providers }))
    // Master-off detection reads TL's OWN snapshot, never viewOc.enabled: the
    // enabled field folds lazily (host mirror timing) and reads stale-true
    // right after a master-off click, which would skip the auto-light. The
    // TL snapshot folds on the master write itself, so it is always fresh.
    const tlTakeoverNow = (tlScope?.getSnapshot().value as { takeover?: unknown } | undefined)?.takeover === true
    if (next && !tlTakeoverNow && tlScope !== undefined) {
      // Light the master AND carry OC.enabled with it in-session: the host
      // mirror only reconciles at boot reliably, so the card writes both sides
      // of the lighting (same value — no fight with the mirror is possible).
      void setWithRetry(tlScope, 'takeover', true).then(({ ok }) => {
        if (!ok) setWriteError(t('card.writeError'))
      })
      void setWithRetry(ocScope, 'enabled', true).then(({ ok }) => {
        if (!ok) setWriteError(t('card.writeError'))
      })
    }
    void setWithRetry(ocScope, 'providers', providers).then(({ ok }) => {
      setPendingOc((cur) => {
        const rest = { ...cur }
        delete rest['providers']
        return rest
      })
      if (!ok) {
        setPendingOc((cur) => ({ ...cur, providers: currentProviders }))
        setWriteError(t('card.writeError'))
      }
    })
  }

  /** The model's extra input modalities declared on the transport ('provider/model' key). */
  const modelExtrasOf = (providerId: string, modelId: string): string[] =>
    extraInputsOf(viewOc)[`${providerId}/${modelId}`] ?? []

  /**
   * Write one model line's sampling overrides onto the transport's `sampling`
   * table ('provider/model' key, the `extraInputs` shape). `undefined` deletes
   * the key entirely so the route falls back to its provider-wide entry — the
   * transport resolves exact → provider, and an empty row would shadow it.
   * The whole row is written, so all six knobs (`temperature`, `topP`, `topK`,
   * `minP`, `repetitionPenalty`, `presencePenalty`) pass through unchanged;
   * the two repeat penalties are the baseline / floor, never auto-written here.
   */
  const commitSampling = (providerId: string, modelId: string, next: SamplingEntry | undefined): void => {
    if (ocScope === undefined || !ocWritable) return
    const current = samplingOf(viewOc)
    const modelKey = `${providerId}/${modelId}`
    const table: Record<string, SamplingEntry> = { ...current }
    if (next === undefined) delete table[modelKey]
    else table[modelKey] = next
    setPendingOc(cur => ({ ...cur, sampling: table }))
    void setWithRetry(ocScope, 'sampling', table).then(({ ok }) => {
      setPendingOc(cur => {
        const rest = { ...cur }
        delete rest['sampling']
        return rest
      })
      if (!ok) {
        setPendingOc(cur => ({ ...cur, sampling: current }))
        setWriteError(t('card.writeError'))
      }
    })
  }

  /** Toggle one model's video/audio/pdf declaration on the transport's extraInputs.
   *  The host pi-ai schema caps model-row `input` at text|image, so omni
   *  modalities live here — effective only while the route is taken over. */
  const toggleModelModality = (providerId: string, modelId: string, modality: 'video' | 'audio' | 'pdf', next: boolean): void => {
    if (ocScope === undefined || !ocWritable) return
    const current = extraInputsOf(viewOc)
    const modelKey = `${providerId}/${modelId}`
    const entry = Array.isArray(current[modelKey]) ? [...current[modelKey]] : []
    const nextEntry = next ? [...new Set([...entry, modality])] : entry.filter((m) => m !== modality)
    const nextDict: Record<string, string[]> = { ...current }
    if (nextEntry.length > 0) nextDict[modelKey] = nextEntry
    else delete nextDict[modelKey]
    setPendingOc((cur) => ({ ...cur, extraInputs: nextDict }))
    void setWithRetry(ocScope, 'extraInputs', nextDict).then(({ ok }) => {
      setPendingOc((cur) => {
        const rest = { ...cur }
        delete rest['extraInputs']
        return rest
      })
      if (!ok) {
        setPendingOc((cur) => ({ ...cur, extraInputs: current }))
        setWriteError(t('card.writeError'))
      }
    })
  }

  /** Patch one model row of one provider. */
  const patchModel = (
    providerId: string,
    index: number,
    patch: (model: Record<string, unknown>) => void,
  ): void => {
    commitProviders((current) => {
      const profile = current[providerId] as { models?: unknown[] } | undefined
      if (profile === undefined || !Array.isArray(profile.models)) return current
      const model = profile.models[index]
      if (typeof model !== 'object' || model === null) return current
      patch(model as Record<string, unknown>)
      return current
    })
  }

  /**
   * Toggle whether a model is a thinking model (`reasoningEfforts` table vs
   * false). Delegates the row patch to {@link writeThinkingRow}: thinking is
   * declared on every protocol, only the completions-only format autofill is
   * protocol-gated.
   */
  const toggleThinking = (entry: CapabilityEntry, next: boolean): void => {
    patchModel(entry.providerId, entry.index, (row) => writeThinkingRow(entry, row, next))
  }

  /**
   * Toggle whether a model accepts reasoning_effort levels.
   *
   * openai-completions only, by construction: the checkbox is no longer
   * rendered anywhere else (issue #7), so this writer can never be reached with
   * a route whose protocol would refuse the field.
   */
  const toggleEffortCapable = (entry: CapabilityEntry, next: boolean): void => {
    if (!completionsCompatConfigurable(entry)) return
    patchModel(entry.providerId, entry.index, (row) => {
      patchCompat(row, (compat) => {
        compat['supportsReasoningEffort'] = next
        // Counterpart of the auto-fill in toggleThinking: effort-capable rows
        // need reasoning_effort on the wire, so drop the toggle-style qwen
        // format when effort turns on (it would drive enable_thinking instead).
        if (next && compat['thinkingFormat'] === 'qwen-chat-template') delete compat['thinkingFormat']
      })
    })
  }

  /** Remove the completions-only compat leftovers from one model row (issue
   *  #7's cleanup half). The audit lives in {@link staleThinkingCompatFields};
   *  this is the one-click repair, and it is a no-op when the row is already
   *  clean. */
  const stripStaleCompat = (entry: CapabilityEntry): void => {
    patchModel(entry.providerId, entry.index, (row) => {
      stripThinkingCompat(entry, row)
    })
  }

  /**
   * Sweep every stale row in one providers write (card-level audit button).
   * One write instead of N: the host validates the whole payload, so a
   * half-cleaned section could still be refused by a row the sweep had not
   * reached yet.
   */
  const stripAllStaleCompat = (): void => {
    commitProviders((current) => {
      for (const entry of entriesOf(current)) {
        const profile = current[entry.providerId] as { models?: unknown[] } | undefined
        if (profile === undefined || !Array.isArray(profile.models)) continue
        const row = profile.models[entry.index]
        if (typeof row !== 'object' || row === null) continue
        stripThinkingCompat(entry, row as Record<string, unknown>)
      }
      return current
    })
  }

  /** Apply one model's wire draft as its `reasoningEfforts` table. */
  const applyDraft = (entry: CapabilityEntry): void => {
    const key = entryKey(entry)
    const draft = drafts[key]
    if (draft === undefined) return
    const table = effortTableOf(draft)
    patchModel(entry.providerId, entry.index, (row) => {
      row['reasoningEfforts'] = table
      // The `supportsReasoningEffort` side effect is a COMPLETIONS-ONLY concern
      // (issue #8): it tells pi-ai's completions wire to send a reasoning_effort
      // string. Anthropic/Responses derive their dispatch from the
      // thinkingLevelMap alone, and the host refuses the field on those
      // protocols — writing it here would reject the WHOLE providers payload,
      // i.e. ticking one level would silently fail the save.
      if (!completionsCompatConfigurable(entry)) return
      // Mark effort support only when the model already had it or the user
      // ticked a reasoning_effort-only level (minimal/low/medium/xhigh/max).
      // A toggle-only model (Qwen3.6: off/high = enable_thinking) must keep
      // supportsReasoningEffort false — flipping it would make the adapter
      // send a reasoning_effort the gateway rejects (400).
      const extended = Object.keys(table).some(level => level !== 'off' && level !== 'on' && level !== 'high')
      if (supportsEffortOf(row) || extended) {
        patchCompat(row, (compat) => {
          compat['supportsReasoningEffort'] = true
        })
      }
    })
  }

  /** A table → the checkbox/wire draft this editor renders (null = unticked). */
  const draftFromTable = (table: Record<string, unknown>): Record<string, string | null> =>
    Object.fromEntries(CAPABILITY_LEVELS.map(level => [
      level,
      table[level] === undefined ? null : (table[level] === null ? '' : String(table[level])),
    ]))

  /**
   * Write the catalog's suggestion for one model in a single click — the work
   * a user would otherwise do by hand from the vendor's docs (tick this level,
   * type that wire value). The suggestion is computed per MODEL (family data
   * plus variant), never from the family table alone, and the refusal path
   * leaves the config untouched so a model the catalog cannot vouch for
   * (unrecognized / low-confidence / on-off only / MiMo-style no-effort) is
   * never given a ladder it would reject.
   */
  const applySuggested = (entry: CapabilityEntry, suggestion: TierSuggestion): void => {
    if (!suggestion.ok) return
    const key = entryKey(entry)
    const table = suggestion.table as Record<string, unknown>
    patchModel(entry.providerId, entry.index, (row) => {
      row['reasoningEfforts'] = table
      // Same completions-only rule as applyDraft: the flag tells pi-ai's
      // completions wire to send reasoning_effort, and the host refuses it on
      // other protocols (writing it would reject the whole providers payload).
      if (!completionsCompatConfigurable(entry)) return
      const extended = Object.keys(table).some(level => level !== 'off' && level !== 'on' && level !== 'high')
      if (supportsEffortOf(row) || extended) {
        patchCompat(row, (compat) => {
          compat['supportsReasoningEffort'] = true
        })
      }
    })
    // Mirror what was written into the visible draft so the checkboxes and
    // wire fields show the applied levels instead of a stale hand draft.
    setDrafts(current => ({ ...current, [key]: draftFromTable(table) }))
  }

  /** Reset a model's draft to its persisted table (or the default high set). */
  const resetDraft = (entry: CapabilityEntry): void => {
    const key = entryKey(entry)
    setDrafts(current => {
      const next = { ...current }
      const table = effortsOf(entry.model)
      if (typeof table === 'object' && table !== null) {
        next[key] = Object.fromEntries(CAPABILITY_LEVELS.map(level => [
          level,
          table[level] === undefined ? null : (table[level] === null ? '' : String(table[level])),
        ]))
      } else {
        next[key] = { off: '', high: 'high' }
      }
      return next
    })
  }

  /** Seed a model's draft when it is first expanded. */
  const ensureDraft = (entry: CapabilityEntry): void => {
    const key = entryKey(entry)
    setDrafts(current => {
      if (current[key] !== undefined) return current
      const next = { ...current }
      const table = effortsOf(entry.model)
      if (typeof table === 'object' && table !== null) {
        next[key] = Object.fromEntries(CAPABILITY_LEVELS.map(level => [
          level,
          table[level] === undefined ? null : (table[level] === null ? '' : String(table[level])),
        ]))
      } else {
        next[key] = { off: '', high: 'high' }
      }
      return next
    })
  }

  /** Apply a one-click preset to every thinking model. */
  const applyPreset = (levels: Record<string, unknown>): void => {
    commitProviders((current) => {
      for (const entry of entriesOf(current)) {
        const profile = current[entry.providerId] as { models?: unknown[] } | undefined
        if (profile === undefined || !Array.isArray(profile.models)) continue
        const model = profile.models[entry.index]
        if (typeof model !== 'object' || model === null) continue
        const row = model as Record<string, unknown>
        if (effortsOf(row) === undefined) continue // only thinking models
        // Replace the table but never touch supportsReasoningEffort: a
        // toggle-only model (Qwen3.6) must stay Off/On (enable_thinking), so
        // the request guard keeps clamping any injected level to its default
        // strength instead of sending a reasoning_effort the gateway rejects.
        row['reasoningEfforts'] = levels
      }
      return current
    })
  }

  /** Seed a model's context-window input when it is first expanded. */
  const seedContext = (entry: CapabilityEntry): void => {
    const key = entryKey(entry)
    setContextRaw(current => {
      if (current[key] !== undefined) return current
      const value = entry.model['contextWindow']
      return {
        ...current,
        [key]: typeof value === 'number' && Number.isFinite(value) ? String(value) : '',
      }
    })
  }

  /** Write (or delete) a model's `contextWindow` in the llm-pi-ai entry. */
  const commitContextWindow = (entry: CapabilityEntry, value: number | undefined): void => {
    const key = entryKey(entry)
    patchModel(entry.providerId, entry.index, (row) => {
      if (value === undefined) delete row['contextWindow']
      else row['contextWindow'] = value
    })
    setContextError(current => {
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  /** Apply one preset immediately. */
  const applyContextPreset = (entry: CapabilityEntry, value: number): void => {
    const key = entryKey(entry)
    setContextRaw(current => ({ ...current, [key]: String(value) }))
    commitContextWindow(entry, value)
  }

  /** Validate and commit the custom input (blur / Enter); empty clears it. */
  const applyContextInput = (entry: CapabilityEntry): void => {
    const key = entryKey(entry)
    const raw = (contextRaw[key] ?? '').trim()
    if (raw === '') {
      commitContextWindow(entry, undefined)
      return
    }
    const validation = validateContextWindow(raw)
    if (!validation.ok) {
      setContextError(current => ({
        ...current,
        [key]: t(validation.reason === 'integer'
          ? 'card.capabilities.contextInteger'
          : 'card.capabilities.contextRange'),
      }))
      return
    }
    commitContextWindow(entry, validation.value)
  }

  /** Clear the model's context-window declaration (delete the field). */
  const clearContext = (entry: CapabilityEntry): void => {
    const key = entryKey(entry)
    setContextRaw(current => ({ ...current, [key]: '' }))
    commitContextWindow(entry, undefined)
  }

  if (unavailable) {
    return (
      <div style={sectionStyle}>
        <p style={hintStyle}>{t('card.capabilities.unavailable')}</p>
      </div>
    )
  }
  if (allEntries.length === 0) {
    return (
      <div style={sectionStyle}>
        <p style={fieldLabelStyle}>{t('card.capabilities')}</p>
        <p style={hintStyle}>{t('card.capabilities.empty')}</p>
      </div>
    )
  }

  const needle = query.trim().toLowerCase()
  const visible = needle === ''
    ? allEntries
    : allEntries.filter(entry =>
      entry.modelId.toLowerCase().includes(needle)
      || entry.providerId.toLowerCase().includes(needle))
  const providerIds = [...new Set(visible.map(entry => entry.providerId))]
  // Issue #7 audit: rows an older version force-wrote the openai-completions
  // compat fields onto. They block the NEXT write on that route wholesale, so
  // the count is surfaced at card level with a route-wide sweep.
  const staleEntries = allEntries.filter(entry => staleThinkingCompatFields(entry).length > 0)

  return (
    <div style={sectionStyle}>
      <p style={fieldLabelStyle}>{t('card.capabilities')}</p>
      <p style={hintStyle}>{t('card.capabilities.hint')}</p>
      {writeError !== null && (
        <p style={{ margin: '0 0 4px', fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-danger, #e5484d)' }} role="status">⚠ {writeError}</p>
      )}
      {staleEntries.length > 0 && (
        <div style={{ margin: '4px 0 6px' }}>
          <p style={{ ...hintStyle, color: 'var(--dsw-alias-warning, #b7791f)' }}>
            {t('card.capabilities.staleCompat')}: {staleEntries.length} / {allEntries.length}
          </p>
          <button
            type="button"
            disabled={readonly || busy}
            onClick={stripAllStaleCompat}
            style={{ ...controlStyle, cursor: readonly || busy ? 'default' : 'pointer' }}
          >
            {t('card.capabilities.stripStaleCompat')}
          </button>
        </div>
      )}

      {/* Search + one-click presets */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', margin: '8px 0 2px' }}>
        <input
          type="text"
          value={query}
          placeholder={t('card.capabilities.search')}
          disabled={readonly || busy}
          style={{ ...controlStyle, flex: '1 1 160px', minWidth: '140px' }}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
        {PRESETS.map(preset => (
          <button
            key={preset.key}
            type="button"
            disabled={readonly || busy}
            onClick={() => applyPreset(preset.levels)}
            style={{
              ...controlStyle,
              cursor: readonly || busy ? 'default' : 'pointer',
              opacity: readonly || busy ? 0.5 : 1,
            }}
          >
            {t(`card.capabilities.preset${preset.key === 'official' ? 'Official' : 'Generic'}`)}
          </button>
        ))}
      </div>

      {visible.length === 0
        ? <p style={hintStyle}>{t('card.capabilities.noMatches')}</p>
        : providerIds.map(providerId => {
          const providerEntries = visible.filter(entry => entry.providerId === providerId)
          const providerOpen = expandedProviders[providerId] === true || needle !== ''
          return (
            <div key={providerId} style={providerStyle}>
              <div style={providerHeadStyle}>
                <button
                  type="button"
                  aria-expanded={providerOpen}
                  disabled={readonly || busy}
                  onClick={() => setExpandedProviders(current => ({
                    ...current,
                    [providerId]: current[providerId] !== true,
                  }))}
                  style={{
                    ...iconButtonStyle,
                    cursor: readonly || busy ? 'default' : 'pointer',
                  }}
                  title={providerOpen ? t('card.capabilities.collapseProvider') : t('card.capabilities.expandProvider')}
                >
                  <ChevronIcon open={providerOpen} />
                </button>
                <p style={providerNameStyle}>{providerId}</p>
                <label
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', whiteSpace: 'nowrap', color: 'var(--dsw-alias-label-secondary)' }}
                  title={t('card.capabilities.developerRoleHint')}
                >
                  <input
                    type="checkbox"
                    checked={developerRoleDisabledOf(providers[providerId])}
                    disabled={readonly || busy}
                    onChange={(event) => toggleDeveloperRole(providerId, event.currentTarget.checked)}
                  />
                  <span>{t('card.capabilities.developerRole')}</span>
                </label>
                <label
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', whiteSpace: 'nowrap', color: ocWritable ? 'var(--dsw-alias-label-secondary)' : 'var(--dsw-alias-label-disabled, var(--dsw-alias-label-caption))' }}
                  title={ocScope === undefined ? t('card.capabilities.takeoverHintAbsent') : t('card.capabilities.takeoverHint')}
                >
                  <input
                    type="checkbox"
                    checked={takeoverActiveOf(viewOc, providerId, viewProviders)}
                    disabled={readonly || busy || !ocWritable}
                    onChange={(event) => toggleTakeover(providerId, event.currentTarget.checked)}
                  />
                  <span>{t('card.capabilities.takeover')}</span>
                </label>
                <p style={providerBadgeStyle}>{providerEntries.length}</p>
              </div>
              {providerOpen
                ? providerEntries.map(entry => {
                  const key = entryKey(entry)
                  const modelOpen = expandedModels[key] === true
                  const efforts = effortsOf(entry.model)
                  const thinking = typeof efforts === 'object'
                  // Display falls back to the provider-level `compat` so a
                  // route-declared thinking/effort posture shows on every model.
                  const compat = compatOf(entry)
                  const supportsEffort = compat['supportsReasoningEffort'] === true
                  // Issue #2/#6/#7: a non-completions protocol refuses the
                  // openai-completions compat FIELDS at the write site. Issue #7
                  // moves them OUT of that surface entirely (they are not
                  // rendered at all) instead of rendering them disabled: the
                  // fields are only reachable once the model is DECLARED a
                  // thinking model AND the route speaks completions. The
                  // Thinking switch stays live on every protocol — it writes
                  // protocol-neutral `reasoningEfforts`, the prerequisite.
                  const compatGated = !completionsCompatConfigurable(entry)
                  const compatOffered = thinking && !compatGated
                  // What an older version force-wrote onto this row (or a
                  // hand-edited cordis.yml left behind): a hard write blocker
                  // for the whole route, so it is surfaced with one-click cleanup.
                  const stale = staleThinkingCompatFields(entry)
                  // The catalog's verdict for THIS model: written by the
                  // 「按建议自动设置」 button, or the reason it is unavailable.
                  const suggestion = suggestedEffortsFor(entry.providerId, entry.modelId)
                  const meta = summaryOf(entry)
                  const format = typeof compat['thinkingFormat'] === 'string'
                    ? compat['thinkingFormat']
                    : undefined
                  return (
                    <div key={key}>
                      <div style={modelRowStyle}>
                        <button
                          type="button"
                          aria-expanded={modelOpen}
                          disabled={readonly || busy}
                          onClick={() => {
                            const next = expandedModels[key] !== true
                            setExpandedModels(current => ({ ...current, [key]: next }))
                            if (next) { ensureDraft(entry); seedContext(entry) }
                          }}
                          style={{
                            ...iconButtonStyle,
                            cursor: readonly || busy ? 'default' : 'pointer',
                          }}
                          title={modelOpen ? t('card.capabilities.closeModelSettings') : t('card.capabilities.openModelSettings')}
                        >
                          <ChevronIcon open={modelOpen} />
                        </button>
                        <p style={modelIdStyle}>{entry.modelId}</p>
                        <span style={badgeStyle} title="text">{meta.text ? 'T' : '–'}</span>
                        <span style={badgeStyle} title="image">{meta.image ? 'IMG' : '–'}</span>
                        {modelExtrasOf(entry.providerId, entry.modelId).includes('video') && <span style={badgeStyle} title="video (extraInputs)">VID</span>}
                        {modelExtrasOf(entry.providerId, entry.modelId).includes('audio') && <span style={badgeStyle} title="audio (extraInputs)">AUD</span>}
                        {modelExtrasOf(entry.providerId, entry.modelId).includes('pdf') && <span style={badgeStyle} title="pdf (extraInputs)">PDF</span>}
                        {meta.context !== null && <span style={badgeStyle}>{meta.context}</span>}
                        {thinking && !supportsEffort && <span style={badgeStyle}>On/Off</span>}
                      </div>
                      {modelOpen
                        ? (
                          <div style={{ padding: '4px 10px 10px', borderTop: '1px solid var(--dsw-alias-border-l2)' }}>
                            {compatGated && <p style={hintStyle}>{t('card.capabilities.apiUnsupported')}</p>}
                            {stale.length > 0 && (
                              <div style={{ margin: '0 0 8px' }}>
                                <p style={{ ...hintStyle, color: 'var(--dsw-alias-warning, #b7791f)' }}>
                                  {t('card.capabilities.staleCompat')}: {stale.join(', ')}
                                </p>
                                <button
                                  type="button"
                                  disabled={readonly || busy}
                                  onClick={() => stripStaleCompat(entry)}
                                  style={{ ...controlStyle, cursor: readonly || busy ? 'default' : 'pointer' }}
                                >
                                  {t('card.capabilities.stripStaleCompat')}
                                </button>
                              </div>
                            )}
                            {/* Layer 1 — base capabilities: is it a thinking model? A vision model? */}
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', margin: '2px 0 8px' }}>
                              <label
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}
                                title={compatGated ? t('card.capabilities.thinkingNative') : undefined}
                              >
                                <input
                                  type="checkbox"
                                  checked={thinking}
                                  disabled={readonly || busy}
                                  onChange={(event) => toggleThinking(entry, event.currentTarget.checked)}
                                />
                                <span>{t('card.capabilities.thinking')}</span>
                              </label>
                              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                                <input
                                  type="checkbox"
                                  checked={meta.image}
                                  disabled={readonly || busy}
                                  onChange={(event) => {
                                    patchModel(entry.providerId, entry.index, (row) => {
                                      // Image input implies text input; the pair is written together.
                                      row['input'] = event.currentTarget.checked ? ['text', 'image'] : ['text']
                                    })
                                  }}
                                />
                                <span>{t('card.capabilities.vision')}</span>
                              </label>
                              {/* Video/audio/pdf declarations live on the taken-over transport
                                  (extraInputs): the host model-row input enum caps at text|image.
                                  `pdf` is accepted by the transport schema (audio|video|pdf) and
                                  renders uploaded PDFs as native OpenAI `file` parts. */}
                              {(['video', 'audio', 'pdf'] as const).map(modality => (
                                <label
                                  key={modality}
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: takeoverActiveOf(viewOc, entry.providerId, viewProviders) ? undefined : 'var(--dsw-alias-label-disabled, var(--dsw-alias-label-caption))' }}
                                  title={t('card.capabilities.mediaHint')}
                                >
                                  <input
                                    type="checkbox"
                                    checked={modelExtrasOf(entry.providerId, entry.modelId).includes(modality)}
                                    disabled={readonly || busy || !ocWritable || !takeoverActiveOf(viewOc, entry.providerId, viewProviders)}
                                    onChange={(event) => toggleModelModality(entry.providerId, entry.modelId, modality, event.currentTarget.checked)}
                                  />
                                  <span>{t(`card.capabilities.${modality}`)}</span>
                                </label>
                              ))}
                            </div>
                            {/* Layer 2 — openai-completions-only compat switch, and
                                only once the model is DECLARED a thinking model:
                                a non-thinking model has no effort wire to declare,
                                and a non-completions route refuses the field. */}
                            {compatOffered
                              ? (
                                <label
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', margin: '0 0 8px' }}
                                >
                                  <input
                                    type="checkbox"
                                    checked={supportsEffort}
                                    disabled={readonly || busy}
                                    onChange={(event) => toggleEffortCapable(entry, event.currentTarget.checked)}
                                  />
                                  <span>{t('card.capabilities.supportsEffort')}</span>
                                </label>
                              )
                              : null}
                            {/* Layer 3 — the per-level wire map (`reasoningEfforts`).
                                PROTOCOL-NEUTRAL (issue #8): the host turns this table
                                into pi-ai's `thinkingLevelMap`, which every protocol
                                reads — Anthropic for its thinking budget, Responses
                                for its reasoning effort, completions for the
                                reasoning_effort string. So the editor must open on a
                                non-completions route too; only the COMPLETIONS
                                toggle-style guard (needs `supportsReasoningEffort`
                                before offering reasoning_effort levels) applies. */}
                            {thinking && (!compatOffered || supportsEffort)
                              ? (
                                <>
                                  {/* Per-level wire editor — the reasoningEfforts map */}
                                  <p style={fieldLabelStyle}>{t('card.capabilities.efforts')}</p>
                                  <div style={{ margin: '4px 0 6px' }}>
                                    {CAPABILITY_LEVELS.map(level => {
                                      const wire = drafts[key]?.[level]
                                      const on = wire !== undefined && wire !== null
                                      return (
                                        <div key={level} style={levelRowStyle}>
                                          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                                            <input
                                              type="checkbox"
                                              checked={on}
                                              disabled={readonly || busy}
                                              onChange={(event) => {
                                                const checked = event.currentTarget.checked
                                                setDrafts(current => {
                                                  const draft = { ...(current[key] ?? {}) }
                                                  draft[level] = checked
                                                    ? (level === 'off' ? '' : level)
                                                    : null
                                                  return { ...current, [key]: draft }
                                                })
                                              }}
                                            />
                                            <span>{level}</span>
                                          </label>
                                          <span style={levelNameStyle}>{level === 'off' ? t('card.capabilities.offPlaceholder') : '→'}</span>
                                          <input
                                            type="text"
                                            value={wire ?? ''}
                                            disabled={readonly || busy || !on}
                                            placeholder={t('card.capabilities.wirePlaceholder')}
                                            style={wireInputStyle}
                                            onChange={(event) => {
                                              setDrafts(current => {
                                                const draft = { ...(current[key] ?? {}) }
                                                draft[level] = event.currentTarget.value
                                                return { ...current, [key]: draft }
                                              })
                                            }}
                                          />
                                        </div>
                                      )
                                    })}
                                  </div>
                                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    <button
                                      type="button"
                                      disabled={readonly || busy}
                                      onClick={() => applyDraft(entry)}
                                      style={{
                                        ...controlStyle,
                                        cursor: readonly || busy ? 'default' : 'pointer',
                                        opacity: readonly || busy ? 0.5 : 1,
                                      }}
                                    >
                                      {t('card.capabilities.applyLevel')}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={readonly || busy}
                                      onClick={() => resetDraft(entry)}
                                      style={{
                                        ...controlStyle,
                                        cursor: readonly || busy ? 'default' : 'pointer',
                                        opacity: readonly || busy ? 0.5 : 1,
                                      }}
                                    >
                                      {t('card.capabilities.restoreDefault')}
                                    </button>
                                    {/* One click from "recognized family" to the
                                        vendor's own level table. Disabled (with
                                        the reason spelled out beside it) when
                                        the catalog cannot vouch for a ladder. */}
                                    <button
                                      type="button"
                                      disabled={readonly || busy || !suggestion.ok}
                                      title={suggestion.ok
                                        ? `${t('card.capabilities.suggestedLevels').replace('%s', suggestion.levels.join('/'))}${suggestion.tier.notes ? `\n${suggestion.tier.notes}` : ''}`
                                        : t(suggestedMissKey(suggestion.reason))}
                                      onClick={() => applySuggested(entry, suggestion)}
                                      style={{
                                        ...controlStyle,
                                        cursor: readonly || busy || !suggestion.ok ? 'default' : 'pointer',
                                        opacity: readonly || busy || !suggestion.ok ? 0.5 : 1,
                                      }}
                                    >
                                      {t('card.capabilities.applySuggested')}
                                    </button>
                                  </div>
                                  <p style={hintStyle}>
                                    {suggestion.ok
                                      ? t('card.capabilities.suggestedLevels').replace('%s', suggestion.levels.join('/'))
                                      : t(suggestedMissKey(suggestion.reason))}
                                  </p>
                                </>
                              )
                              : null}
                            {/* Layer 4 — thinking format (wire serialization). Same
                                two conditions as Layer 2: it is a completions-only
                                compat field describing how a THINKING model's
                                levels serialize, so it is absent everywhere else. */}
                            {compatOffered && (
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '10px' }}>
                              <label style={fieldStyle}>
                                <span style={fieldLabelStyle}>{t('card.capabilities.thinkingFormat')}</span>
                                <select
                                  style={controlStyle}
                                  value={format ?? 'inherit'}
                                  disabled={readonly || busy}
                                  onChange={(event) => {
                                    const next = event.currentTarget.value
                                    patchModel(entry.providerId, entry.index, (row) => {
                                      patchCompat(row, (compat) => {
                                        if (next === 'inherit') delete compat['thinkingFormat']
                                        else compat['thinkingFormat'] = next
                                      })
                                    })
                                  }}
                                >
                                  <option value="inherit">{t('card.capabilities.thinkingFormat.inherit')}</option>
                                  {THINKING_FORMATS.map(formatOption => (
                                    <option key={formatOption} value={formatOption}>{formatOption}</option>
                                  ))}
                                </select>
                              </label>
                            </div>
                            )}
                            {/* Context-window limit: presets + custom integer (written to llm-pi-ai, live on next request) */}
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '10px' }}>
                              <label style={fieldStyle}>
                                <span style={fieldLabelStyle}>{t('card.capabilities.contextWindow')}</span>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                                  {CONTEXT_WINDOW_PRESETS.map(preset => (
                                    <button
                                      key={preset.value}
                                      type="button"
                                      disabled={readonly || busy}
                                      onClick={() => applyContextPreset(entry, preset.value)}
                                      style={{
                                        ...controlStyle,
                                        padding: '2px 8px',
                                        cursor: readonly || busy ? 'default' : 'pointer',
                                        opacity: readonly || busy ? 0.5 : 1,
                                      }}
                                    >
                                      {preset.label}
                                    </button>
                                  ))}
                                  <input
                                    type="text"
                                    value={contextRaw[key] ?? ''}
                                    disabled={readonly || busy}
                                    placeholder={t('card.capabilities.contextCustomPlaceholder')}
                                    style={{ ...controlStyle, width: '120px' }}
                                    onChange={(event) => {
                                      const next = event.currentTarget.value
                                      setContextRaw(current => ({ ...current, [key]: next }))
                                    }}
                                    onBlur={() => applyContextInput(entry)}
                                    onKeyDown={(event) => {
                                      if (event.key === 'Enter') event.currentTarget.blur()
                                    }}
                                  />
                                  <button
                                    type="button"
                                    disabled={readonly || busy}
                                    onClick={() => clearContext(entry)}
                                    style={{
                                      ...controlStyle,
                                      cursor: readonly || busy ? 'default' : 'pointer',
                                      opacity: readonly || busy ? 0.5 : 1,
                                    }}
                                  >
                                    {t('card.capabilities.contextClear')}
                                  </button>
                                </div>
                                {contextError[key] !== undefined
                                  ? (
                                    <span style={{ margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-danger, #e5484d)' }}>
                                      {contextError[key]}
                                    </span>
                                  )
                                  : null}
                              </label>
                            </div>
                            {/* Sampling overrides (temperature / top_p / top_k /
                                min_p / repetition_penalty / presence_penalty)
                                for the TAKEN-OVER transport: the only place a
                                user can stop a custom gateway from falling back
                                to its own default temperature (vLLM 1.0), which
                                is what collapses some quantized endpoints, and
                                set the repeat-penalty baseline the guard may
                                only raise. Written to the transport's `sampling`
                                table as one whole row, live on the next request. */}
                            {(() => {
                              const resolved = resolveSamplingEntry(samplingOf(viewOc), entry.providerId, entry.modelId)
                              return (
                                <SamplingSection
                                  providerId={entry.providerId}
                                  modelId={entry.modelId}
                                  entry={resolved.entry}
                                  inherited={resolved.inherited}
                                  active={takeoverActiveOf(viewOc, entry.providerId, viewProviders)}
                                  readonly={readonly || busy || !ocWritable}
                                  t={t}
                                  onCommit={next => commitSampling(entry.providerId, entry.modelId, next)}
                                />
                              )
                            })()}
                          </div>
                        )
                        : null}
                    </div>
                  )
                })
                : null}
            </div>
          )
        })}
      {readonly ? <p style={hintStyle}>{t('card.readonly')}</p> : null}
    </div>
  )
}

/**
 * The absent-llm-deepseek snapshot: module-level CONSTANT (the stable-snapshot
 * rule that killed the first-ever panel mount, #185).
 */
const DS_ABSENT_SNAPSHOT = Object.freeze({
  status: 'unavailable' as const,
  value: undefined,
  revision: undefined,
  writable: false,
  base: undefined,
  user: undefined,
  mode: 'memory' as const,
})

/**
 * Official DeepSeek model context-window editor (4.4.0): the per-line editor
 * lived only in the ModelPanel; with the seat takeover off by default the
 * card owns it. Writes mirror the panel's DEEPSEEK branch exactly: the model
 * entry's `contextWindow` when listed, the route `defaultContextWindow`
 * otherwise (clear = back to the native 1M).
 * @param props - the llm-deepseek scope (absent = section hidden), copy, fence.
 * @returns the editor block, or null when the namespace/scope is unavailable.
 */
function DeepSeekContextSection(props: {
  scope: SettingsScope<unknown> | undefined
  t: (key: string) => string
  readonly: boolean
}): JSX.Element | null {
  const { scope, t, readonly } = props
  const subscribe = useCallback(
    (listener: () => void) => (scope !== undefined ? scope.subscribe(listener) : () => {}),
    [scope],
  )
  const getSnapshot = useCallback(
    () => (scope === undefined ? DS_ABSENT_SNAPSHOT : scope.getSnapshot()),
    [scope],
  )
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)
  const [raw, setRaw] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  if (snapshot.status !== 'ready') return null
  const section = deepseekSectionOf(snapshot)
  const models = section.models ?? []
  if (models.length === 0 && section.defaultContextWindow === undefined) return null
  const writable = snapshot.writable && !readonly && !busy

  /** Commit one row's window (index -1 = the route default layer). */
  const commit = (index: number, value: number | undefined): void => {
    if (scope === undefined || !writable) return
    setBusy(true)
    const rows = (deepseekSectionOf(scope.getSnapshot()).models ?? []).map(entry => ({ ...entry }))
    const write = index >= 0
      ? scope.set('models', rows.map((entry, at) => {
        if (at !== index) return entry
        if (value === undefined) {
          const rest = { ...entry }
          delete rest['contextWindow']
          return rest
        }
        return { ...entry, contextWindow: value }
      }))
      : scope.set('defaultContextWindow', value ?? DEEPSEEK_DEFAULT_WINDOW)
    void write.then(
      () => {
        setBusy(false)
        setErrors(cur => {
          const next = { ...cur }
          delete next[String(index)]
          return next
        })
      },
      () => {
        setBusy(false)
        setErrors(cur => ({ ...cur, [String(index)]: t('card.capabilities.failed') }))
      },
    )
  }

  /** Validate and commit the custom input; empty clears. */
  const applyCustom = (index: number): void => {
    const key = String(index)
    const trimmed = (raw[key] ?? '').trim()
    if (trimmed === '') {
      commit(index, undefined)
      return
    }
    const validation = validateContextWindow(trimmed)
    if (!validation.ok) {
      setErrors(cur => ({
        ...cur,
        [key]: t(validation.reason === 'integer' ? 'input.context.integer' : 'input.context.range'),
      }))
      return
    }
    commit(index, validation.value)
  }

  const rows: { label: string; index: number; value: number | undefined }[] = [
    ...models.map((entry, index) => ({
      label: String(entry['name'] ?? entry['id'] ?? index),
      index,
      value: contextWindowOf(entry),
    })),
    { label: t('model.panel.window'), index: -1, value: section.defaultContextWindow },
  ]

  return (
    <div style={sectionStyle}>
      <p style={fieldLabelStyle}>{t('card.dsContextTitle')}</p>
      {rows.map(row => {
        const key = String(row.index)
        return (
          <div key={key} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
            <span style={{ ...fieldLabelStyle, margin: 0 }}>{row.label}</span>
            <span style={badgeStyle}>{row.value === undefined ? t('input.context.unset') : formatContextWindow(row.value)}</span>
            {CONTEXT_WINDOW_PRESETS.map(preset => (
              <button
                key={preset.value}
                type="button"
                disabled={!writable}
                onClick={() => commit(row.index, preset.value)}
                style={{
                  ...controlStyle,
                  padding: '2px 8px',
                  cursor: writable ? 'pointer' : 'default',
                  opacity: writable ? 1 : 0.5,
                }}
              >
                {preset.label}
              </button>
            ))}
            <input
              type="text"
              inputMode="numeric"
              value={raw[key] ?? ''}
              disabled={!writable}
              placeholder={t('card.capabilities.contextCustomPlaceholder')}
              style={{ ...controlStyle, width: '120px' }}
              onChange={event => setRaw(cur => ({ ...cur, [key]: event.currentTarget.value }))}
              onKeyDown={event => { if (event.key === 'Enter') applyCustom(row.index) }}
            />
            <button
              type="button"
              disabled={!writable || row.value === undefined}
              onClick={() => commit(row.index, undefined)}
              style={{ ...controlStyle, padding: '2px 8px' }}
            >
              {t('input.context.clear')}
            </button>
            {errors[key] !== undefined && (
              <span style={{ fontSize: '12px', color: 'var(--dsw-alias-danger, #e5484d)' }}>{errors[key]}</span>
            )}
          </div>
        )
      })}
    </div>
  )
}

/**
 * The card body, wrapped in a disclosure shell like every peer settings card:
 * a header (name + description + chevron) that toggles the body, expanded by
 * default so the family section reads as an open page of drawers.
 * @param props - locale copy and the injected scopes.
 */
export function ThinkingLevelsCard({ t, scope, piAiScope, ocScope, deepseekScope, compactionScope }: ThinkingLevelsCardProps): JSX.Element {
  const [open, setOpen] = useState(true)
  // Stable subscription identities (see ModelCapabilities): the host controller
  // folds a fresh snapshot on every subscribe, so per-render inline lambdas
  // would resubscribe→fold→re-render forever.
  const subscribe = useCallback((listener: () => void) => scope.subscribe(listener), [scope])
  const getSnapshot = useCallback(() => scope.getSnapshot(), [scope])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)
  const unavailable = snapshot.status === 'unavailable'
  const readonly = unavailable || !snapshot.writable
  // configForms serves the STORED doc: volatile fields arrive as plain values
  // (simplify() unwraps the live refs before persistence), so the card sees a
  // plain config shape even though the host-side type carries Volatile unions.
  const value = (snapshot.value ?? {}) as unknown as Partial<{
    enabled: boolean
    level: EffortId
    allowDowngrade: boolean
    allowUpgrade: boolean
    takeover: boolean
    takeoverUi: boolean
    contextRing: boolean
    defaultPricing: PricingPolicy
    simpleTools: string[]
    sliderTheme: SliderThemeId
    sliderEffect: SliderEffectId
    sliderThumb: SliderThumbId
    sliderColorStart: string
    sliderColorMid: string
    sliderColorMax: string
    sliderTicks: SliderTicksId
    sliderModelRing: boolean
    sliderParticleShape: SliderParticleShapeId
    sliderParticleSymbol: string
  }>
  // Optimistic overlay for this card's own writes (plan §E): same contract as
  // the capability card's overlay — clear on resolve(true), roll back + banner
  // on resolve(false).
  const [pendingTl, setPendingTl] = useState<Partial<{ enabled: boolean; level: EffortId; subagentLevel: EffortId | 'inherit'; allowDowngrade: boolean; allowUpgrade: boolean; takeover: boolean; takeoverUi: boolean; contextRing: boolean; defaultPricing: PricingPolicy; simpleTools: string[]; sliderTheme: SliderThemeId; sliderEffect: SliderEffectId; sliderThumb: SliderThumbId; sliderColorStart: string; sliderColorMid: string; sliderColorMax: string; sliderTicks: SliderTicksId; sliderModelRing: boolean; sliderParticleShape: SliderParticleShapeId; sliderParticleSymbol: string }>>({})
  const [writeErrorTl, setWriteErrorTl] = useState<string | null>(null)
  // The simple-tool allowlist is edited as free text (comma/space separated) and
  // written back as a deduped string[]; the local text is the source of truth for
  // the input so typing a trailing comma does not fight the persisted array.
  const [simpleToolsText, setSimpleToolsText] = useState<string>((value.simpleTools ?? []).join(', '))
  const viewValue = { ...value, ...pendingTl }
  // 首次使用引导：本地标记持久化；卡底「重新查看引导」清标记就地重开。
  const [guideOpen, setGuideOpen] = useState(() => !isGuideSkipped('thinking-levels'))
  const level = EFFORT_OPTIONS.includes(viewValue.level as EffortId) ? viewValue.level as EffortId : 'auto'
  const rawSub = (viewValue as { subagentLevel?: unknown }).subagentLevel
  const subagentLevel = SUBAGENT_OPTIONS.includes(rawSub as EffortId | 'inherit') ? rawSub as EffortId | 'inherit' : 'inherit'
  const defaultPricing = PRICING_OPTIONS.includes(viewValue.defaultPricing as PricingPolicy) ? viewValue.defaultPricing as PricingPolicy : 'estimate'
  const writeTl = (field: 'enabled' | 'level' | 'subagentLevel' | 'allowDowngrade' | 'allowUpgrade' | 'simpleTools' | 'takeover' | 'takeoverUi' | 'contextRing' | 'defaultPricing' | 'sliderTheme' | 'sliderEffect' | 'sliderThumb' | 'sliderColorStart' | 'sliderColorMid' | 'sliderColorMax' | 'sliderTicks' | 'sliderModelRing' | 'sliderParticleShape' | 'sliderParticleSymbol', v: unknown): void => {
    setPendingTl((cur) => ({ ...cur, [field]: v as never }))
    void setWithRetry(scope, field, v).then(({ ok }) => {
      setPendingTl((cur) => {
        const rest = { ...cur }
        delete rest[field]
        return rest
      })
      if (!ok) setWriteErrorTl(t('card.writeError'))
    })
    // The takeover master carries OC.enabled with it in-session (same value):
    // the host mirror reconciles at boot, but an in-session flip must take
    // effect immediately — writing the same value the mirror would write can
    // never fight it.
    if (field === 'takeover' && typeof v === 'boolean' && ocScope !== undefined) {
      void setWithRetry(ocScope, 'enabled', v).then(({ ok }) => {
        if (!ok) setWriteErrorTl(t('card.writeError'))
      })
    }
  }
  /**
   * Optimistically overlay a whole reset batch, then persist it one field at a
   * time. Serializing avoids concurrent optimistic-lock conflicts on the same
   * settings scope (a parallel batch can drop the tail fields).
   */
  const writeTlMany = async (entries: readonly { field: SliderAppearanceField; value: unknown }[]): Promise<void> => {
    setPendingTl((cur) => {
      const next = { ...cur }
      for (const entry of entries) next[entry.field] = entry.value as never
      return next
    })
    for (const entry of entries) {
      const { ok } = await setWithRetry(scope, entry.field, entry.value)
      setPendingTl((cur) => {
        const rest = { ...cur }
        delete rest[entry.field]
        return rest
      })
      if (!ok) {
        setWriteErrorTl(t('card.writeError'))
        return
      }
    }
  }

  return (
    <div style={{
      border: '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.35))',
      background: 'var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.05))',
      borderRadius: '12px',
      transition: 'border-color 0.16s, background 0.16s',
    }}>
      <button
        type="button"
        aria-expanded={open}
        style={{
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
        }}
        onClick={() => { setOpen(current => !current) }}
      >
        <span style={{ flex: '1 1 0%', minWidth: 0 }}>
          <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--dsw-alias-label-primary)' }}>{t('card.title')}</div>
          <div style={{ color: 'var(--dsw-alias-label-tertiary, rgba(127,127,127,0.8))', fontSize: '13px', lineHeight: 1.5 }}>{t('card.description')}</div>
        </span>
        <svg
          width="16" height="16" viewBox="0 0 16 16" aria-hidden
          style={{
            color: 'var(--dsw-alias-label-tertiary, rgba(127,127,127,0.8))',
            flex: '0 0 auto',
            transition: 'transform 0.16s',
            transform: open ? 'rotate(180deg)' : 'none',
          }}
        >
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open
        ? (
          <div style={{ padding: '12px 16px' }}>
            {/* 引导重启入口放在设置面上方：贴士也渲染在同一位置，跳过之后一眼就能重开。 */}
            <p style={{ margin: '0 0 10px' }}>
              <GuideRestartButton ns="thinking-levels" onOpen={() => { setGuideOpen(true) }} />
            </p>
            {guideOpen
              ? (
                <GuidePanel
                  ns="thinking-levels"
                  steps={guideSteps(THINKING_GUIDE_STEPS)}
                  onClose={() => { setGuideOpen(false) }}
                />
              )
              : null}
            {unavailable
              ? (
                <div style={{ fontSize: '13px', color: 'var(--dsw-alias-label-tertiary)' }}>
                  {t('card.unavailable')}
                </div>
              )
              : (
                <>
                  <div style={rowStyle}>
                    <label htmlFor="plugin-config-thinking-levels-level" style={labelStyle}>{t('card.level')}</label>
                    <select
                      id="plugin-config-thinking-levels-level"
                      value={level}
                      disabled={readonly}
                      style={controlStyle}
                      onChange={(event) => { writeTl('level', event.currentTarget.value as EffortId) }}
                    >
                      {EFFORT_OPTIONS.map((option) => (
                        <option key={option} value={option}>{t(`card.level.${option}`)}</option>
                      ))}
                    </select>
                  </div>
                  <div style={rowStyle}>
                    <label htmlFor="plugin-config-thinking-levels-subagent" style={labelStyle} title={t('card.subagentLevelHint')}>{t('card.subagentLevel')}</label>
                    <select
                      id="plugin-config-thinking-levels-subagent"
                      value={subagentLevel}
                      disabled={readonly}
                      style={controlStyle}
                      onChange={(event) => { writeTl('subagentLevel', event.currentTarget.value as EffortId | 'inherit') }}
                    >
                      {SUBAGENT_OPTIONS.map((option) => (
                        <option key={option} value={option}>{option === 'inherit' ? t('card.subagentLevel.inherit') : t(`card.level.${option}`)}</option>
                      ))}
                    </select>
                  </div>
                  <div style={rowStyle}>
                    <label htmlFor="plugin-config-thinking-levels-enabled" style={labelStyle}>{t('card.enabled')}</label>
                    <PillToggle
                      id="plugin-config-thinking-levels-enabled"
                      checked={viewValue.enabled ?? true}
                      disabled={readonly}
                      onChange={(next) => { writeTl('enabled', next) }}
                    />
                  </div>
                  <div style={rowStyle}>
                    <label
                      htmlFor="plugin-config-thinking-levels-takeover"
                      style={labelStyle}
                      title={t('card.masterTakeoverHint')}
                    >{t('card.masterTakeover')}</label>
                    <PillToggle
                      id="plugin-config-thinking-levels-takeover"
                      checked={viewValue.takeover ?? false}
                      disabled={readonly}
                      title={t('card.masterTakeoverHint')}
                      onChange={(next) => { writeTl('takeover', next) }}
                    />
                  </div>
                  <div style={rowStyle}>
                    <label
                      htmlFor="plugin-config-thinking-levels-takeover-ui"
                      style={labelStyle}
                      title={t('card.takeoverUiHint')}
                    >{t('card.takeoverUi')}</label>
                    <PillToggle
                      id="plugin-config-thinking-levels-takeover-ui"
                      checked={viewValue.takeoverUi ?? false}
                      disabled={readonly}
                      title={t('card.takeoverUiHint')}
                      onChange={(next) => { writeTl('takeoverUi', next) }}
                    />
                  </div>
                  {/* Visible explainer (user feedback: what enabling actually
                      buys must be readable without hunting for a tooltip). */}
                  <p style={{ ...hintStyle, margin: '2px 0 10px' }}>{t('card.takeoverUiHint')}</p>
                  <div style={rowStyle}>
                    <label htmlFor="plugin-config-thinking-levels-context-ring" style={labelStyle} title={t('card.contextRingHint')}>
                      {t('card.contextRing')}
                    </label>
                    <PillToggle
                      id="plugin-config-thinking-levels-context-ring"
                      checked={viewValue.contextRing ?? true}
                      disabled={readonly || viewValue.takeoverUi !== true}
                      title={t('card.contextRingHint')}
                      onChange={(next) => { writeTl('contextRing', next) }}
                    />
                  </div>
                  <p style={{ ...hintStyle, margin: '2px 0 10px' }}>{t('card.contextRingHint')}</p>
                  <SliderAppearanceCard value={viewValue} write={writeTl} writeMany={writeTlMany} readonly={readonly} t={t} />
                  <div style={rowStyle}>
                    <label htmlFor="plugin-config-thinking-levels-downgrade" style={labelStyle}>{t('card.allowDowngrade')}</label>
                    <PillToggle
                      id="plugin-config-thinking-levels-downgrade"
                      checked={viewValue.allowDowngrade ?? true}
                      disabled={readonly || viewValue.level !== 'auto'}
                      onChange={(next) => { writeTl('allowDowngrade', next) }}
                    />
                  </div>
                  <div style={rowStyle}>
                    <label htmlFor="plugin-config-thinking-levels-upgrade" style={labelStyle}>{t('card.allowUpgrade')}</label>
                    <PillToggle
                      id="plugin-config-thinking-levels-upgrade"
                      checked={viewValue.allowUpgrade ?? false}
                      disabled={readonly || viewValue.level !== 'auto'}
                      onChange={(next) => { writeTl('allowUpgrade', next) }}
                    />
                  </div>
                  <div style={rowStyle}>
                    <label
                      htmlFor="plugin-config-thinking-levels-default-pricing"
                      style={labelStyle}
                      title={t('card.defaultPricingHint')}
                    >{t('card.defaultPricing')}</label>
                    <select
                      id="plugin-config-thinking-levels-default-pricing"
                      value={defaultPricing}
                      disabled={readonly}
                      style={controlStyle}
                      onChange={(event) => { writeTl('defaultPricing', event.currentTarget.value) }}
                    >
                      {PRICING_OPTIONS.map((option) => (
                        <option key={option} value={option}>{t(`card.defaultPricing.${option}`)}</option>
                      ))}
                    </select>
                  </div>
                  <div style={fieldStyle}>
                    <div style={rowStyle}>
                      <label htmlFor="plugin-config-thinking-levels-simple-tools" style={labelStyle}>{t('card.simpleTools')}</label>
                      <input
                        id="plugin-config-thinking-levels-simple-tools"
                        type="text"
                        style={controlStyle}
                        disabled={readonly}
                        value={simpleToolsText}
                        placeholder="shell, pwsh, web_fetch"
                        onChange={(event) => {
                          const raw = event.currentTarget.value
                          setSimpleToolsText(raw)
                          const parsed = Array.from(new Set(raw.split(/[,\s]+/).map(token => token.trim()).filter(token => token !== '')))
                          writeTl('simpleTools', parsed)
                        }}
                      />
                    </div>
                    <p style={{ ...hintStyle, margin: '2px 0 10px' }}>{t('card.simpleToolsHint')}</p>
                  </div>
                  {writeErrorTl !== null && (
                    <p style={{ margin: '8px 0 0', fontSize: '12px', color: 'var(--dsw-alias-danger, #e5484d)' }} role="status">⚠ {writeErrorTl}</p>
                  )}
                  {!snapshot.writable
                    && <p style={{ margin: '8px 0 0', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' }}>{t('card.readonly')}</p>}
                  <EffortSyncSection scope={piAiScope} t={t} readonly={readonly} />
                  <CompactionPolicySection compactionScope={compactionScope} piAiScope={piAiScope} t={t} readonly={readonly} />
                  <ModelCapabilities scope={piAiScope} ocScope={ocScope} tlScope={scope} t={t} readonly={readonly} />
                  <DeepSeekContextSection scope={deepseekScope} t={t} readonly={readonly} />
                </>
              )}
          </div>
        )
        : null}
      {/* 面板常驻 star 快车道：仓库链接永留，求星话术可一键收起（dismissed 键 dsh.star.thinking-levels） */}
      <span
        ref={(node) => {
          if (node && !node.firstChild) node.appendChild(mountStarRow())
        }}
      />
    </div>
  )
}
