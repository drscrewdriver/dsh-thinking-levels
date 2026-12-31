/**
 * dsh-thinking-levels — browser half.
 *
 * Registers the `thinking-levels` dictionaries and one composer model-seat
 * panel (`conversation.input.model`) carrying the per-line context-window
 * editor.
 *
 * The plugin's own settings (default level, enable toggle, scheduler bounds)
 * have NO standalone settings card since the DSH 0.1.7 line: the host renders
 * the Plugins settings form declaratively from the `.volatile()` fields of the
 * schema in src/index.ts, and the runtime values flow through the
 * `configForms` service keyed by the composition entry id. The former
 * per-plugin settings card was dropped with that migration (its seat no
 * longer exists in 0.1.7), including its llm-pi-ai model-capability editor.
 * DSH 0.2.0 restores a client face for them: the family settings section
 * below and the Plugins-page `plugins.bundle.config` card (same component,
 * same inject factory).
 *
 * All @deepseek-ai/* imports are type-only: collaboration happens through
 * cordis services (`configForms`) and slot registration only (client bundle
 * purity).
 */
import { createElement } from 'react'
import type { ComponentType, ReactNode } from 'react'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// DSH 0.1.5 moved the `ctx.slots` Context augmentation here (it used to live in
// the retired `dsh-client-runtime` package): importing the client types restores
// the typed `ctx.slots` member on the cordis Context surface.
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import { LOCALE_PACKS, NS, de, en, es, fr, it, ja, ko, pt, ru, zh } from './locales.ts'
import { ModelPanel, type ModelPanelInjected } from './model-panel.tsx'
import type { TeamSwitchFace } from './team-mode-row.tsx'
import { EffortTrace } from './effort-trace.tsx'
import { projectionValueOf } from './projection-value.ts'
import { ProjectionDataHook } from './context-ring.tsx'
import { FamilySettingsSection, type FamilySectionInjected, type FamilyTabEntry } from './family-tab.tsx'
// Type-only: pulls the settings shell's SlotMap merges ('settings.section').
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'

/**
 * The plugin-family shared settings surface: ONE top-level `settings.section`
 * nav entry (「起子插件设置」) whose entry declares the `dsh-family.tab` child
 * slot; sibling plugins contribute their cards there (session-guard first) and
 * the section renders them as tabs — the built-in Plugins section's
 * tabs-around-pages pattern; every card drawer is expanded by default. Declaring is claiming (ui-slots): the child slot
 * exists exactly while this section entry does, and a contributor's
 * `ctx.slots.inject('dsh-family.tab', …)` idles harmlessly if this plugin is
 * absent (an undischarged inject never blocks the client half).
 */
declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface SlotMap {
    'dsh-family.tab': { kind: 'list'; scope: 'root' }
    /**
     * Plugins-page configuration card (official ui-plugin-manager contract):
     * keyed by the bundle's package name, rendered on the bundle's detail page
     * with `{ view: 'page' }` owner props. Declared here because community
     * plugins don't import the official package's client types — the same
     * merge pattern as dsh-tidy-display's settings-slots.ts.
     */
    'plugins.bundle.config': { kind: 'keyed'; scope: 'root'; owner: Record<string, unknown> }
  }
}

/** Services required by the browser half (the common floor across all host
 * generations). Generation-specific services resolve through separate deferred
 * injects below: a cordis inject naming an absent service would pend forever,
 * so `configForms` (0.1.7+), `settingsScope` (≤0.1.6) and `modelDirectories`
 * each get their own inject that simply never fires where the service is
 * missing — shape-detected availability, never version-guessed.
 */
export const inject = ['slots', 'locale']

/**
 * The openai-completions transport's settings namespace, resolved per render:
 * its composition entry id changed shape across packaging history
 * (`dsh-llm-openai-completions` in the 0.4.0 fragment; earlier manual installs
 * used the short form), so both candidates are probed and the one the host's
 * describe document actually carries wins. A handle for an absent namespace
 * reports `unavailable` forever, which the capability card treats as "transport
 * absent" — that degradation is only honest when BOTH candidates are absent.
 */
const OC_NAMESPACE_PREFERRED = 'dsh-llm-openai-completions'
const OC_NAMESPACE_LEGACY = 'llm-openai-completions'

interface ScopeStatusFace {
  getSnapshot?: () => { status?: 'loading' | 'ready' | 'unavailable' }
}

function ocTransportScopeOf(scopeOf: (ns: string) => unknown): unknown {
  const preferredScope = scopeOf(OC_NAMESPACE_PREFERRED) as ScopeStatusFace | undefined
  const status = typeof preferredScope?.getSnapshot === 'function'
    ? preferredScope.getSnapshot().status
    : undefined
  // `loading` means the mirror is still folding — the preferred face may still
  // turn ready, so keep it rather than degrading to the legacy name.
  if (status === 'unavailable') return scopeOf(OC_NAMESPACE_LEGACY)
  return preferredScope
}

const TL_NAMESPACE_MODERN = 'dsh-thinking-levels'
const TL_NAMESPACE_LEGACY = 'thinking-levels'

/**
 * The plugin's own settings scope, generation-probed like the transport above:
 * 0.1.7+ keys configForms by the composition entry id (`dsh-thinking-levels`),
 * while ≤0.1.6 hosts register the settings section under `thinking-levels` —
 * the same namespace the legacy card reads. A handle for an absent namespace
 * reports `unavailable` forever, which is the probe signal.
 */
function tlSettingsScopeOf(scopeOf: (ns: string) => unknown): unknown {
  const modern = scopeOf(TL_NAMESPACE_MODERN) as ScopeStatusFace | undefined
  const status = typeof modern?.getSnapshot === 'function'
    ? modern.getSnapshot().status
    : undefined
  if (status === 'unavailable') {
    logOwnScopeOnce(false, status)
    return scopeOf(TL_NAMESPACE_LEGACY)
  }
  logOwnScopeOnce(true, status)
  return modern
}

/** One-shot generation probe line (client mirror of the server's
 * installSection-style log): which own-settings namespace the family section
 * settled on, and why. Never repeats — render-time callers hit this often. */
let ownScopeLogged = false
function logOwnScopeOnce(modern: boolean, status: unknown): void {
  if (ownScopeLogged) return
  ownScopeLogged = true
  console.info(`[dsh-thinking-levels] own-scope ns = ${modern ? TL_NAMESPACE_MODERN : TL_NAMESPACE_LEGACY} (modern status=${String(status)})`)
}

/**
 * Raw ledger record: ui-slots keeps `component` and the per-entry `inject` on
 * the entry objects of `ctx.slots.entries(key)` on every host line (the
 * public SlotMap typing narrows to options only, so the direct-mount face
 * widens the shape locally).
 */
interface FamilyLedgerEntry {
  options: { id?: string; locale?: string }
  component?: ComponentType<Record<string, unknown>>
  inject?: () => unknown
}

/**
 * Client plugin body: dictionaries plus the composer quick-control slot.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  // `locale.bind` is a 0.1.7+ face; the only apply-scope use is the family
  // section's nav label (registered in the configForms path below), so the
  // fallback never renders anywhere.
  const locale = ctx.locale as { bind?: (ns: string) => (key: string) => string }
  const t = typeof locale.bind === 'function' ? locale.bind(NS) : (key: string) => key
  // The one scope factory, set by whichever generation's settings channel the
  // host provides (see the waist injects at the end of apply).
  let scopeOf: ((ns: string) => unknown) | undefined
  /** One-shot guard for `registerModernSurface` — see its declaration for why a
   * second call is not merely redundant but destructive (double seating). */
  let modernSurfaceClaimed = false
  const scopeInject = (ctx as unknown as {
    inject: (deps: string[], cb: (scope: Record<string, unknown>) => void) => void
  }).inject

  // The host's LocaleRuntime can accept additional selectable languages
  // (`addLanguage`); the built-in list is only zh/en. Probe, never assume — a host
  // without the API keeps zh/en and still gets every dictionary (harmless extra).
  // `register(ns, dicts)` is typed to the built-in locale ids, so the nine packed
  // dictionaries go through the single-locale overload on the widened face below.
  const runtime = ctx.locale as {
    register: (ns: string, locale: string | Record<string, Record<string, string>>, dict?: Record<string, string>) => () => void
    addLanguage?: (input: { id: string; label: string; fallback: string }) => () => void
  }
  ctx.effect(() => {
    const disposers: Array<() => void> = []
    if (typeof runtime.addLanguage === 'function') {
      for (const pack of LOCALE_PACKS) {
        // One bad entry must never take the other languages down with it: the host
        // rejects a duplicate id or an unknown fallback target, and that is a
        // configuration fact, not a reason to lose the other dictionaries.
        try {
          disposers.push(runtime.addLanguage({ id: pack.id, label: pack.label, fallback: pack.fallback }))
        } catch (error) {
          console.warn(`[dsh-thinking-levels] addLanguage(${pack.id}) refused by the host:`, error)
        }
      }
    }
    disposers.push(runtime.register(NS, { zh, en }))
    for (const [id, dict] of [['ja', ja], ['ko', ko], ['fr', fr], ['de', de], ['it', it], ['ru', ru], ['es', es], ['pt', pt]] as const) {
      disposers.push(runtime.register(NS, id, dict))
    }
    return () => { for (const dispose of disposers) dispose() }
  }, 'dsh-thinking-levels: dictionaries')

  // Composer model seat: one registered entry named after the seat with
  // `priority: -1` replaces the shipped `ModelSelect` trigger and popup
  // outright (the official popup renders no slots, so occupying the seat is
  // the only way to contribute inside it — the dsh-reasoning-effort pattern).
  // The panel renders its own picker over the harness's shared
  // `modelDirectories` service (model switching keeps working) and puts a
  // context-window editor on every model line: custom gateways write the
  // `llm-pi-ai` entry config, official DeepSeek models write the
  // `llm-deepseek` entry (its `models[].contextWindow`, else the provider
  // default).
  // Resolve `modelDirectories` through a cordis inject, NOT a synchronous
  // property read: at apply time the ui-model-selection module's service may
  // not be started yet, and the property read returned undefined on 0.1.7
  // hosts — the whole panel was silently skipped and the shipped selector
  // stayed. The deferred inject waits for the service to start; on harness
  // lines without the module the callback never fires or sees undefined,
  // leaving the shipped selector untouched.
  //
  // The inject must ALSO declare the resolver's own dependency set
  // (`sessions`, `remote`, `remote.session`, `remote.subagents` — ui-model-selection's
  // `ModelDirectoryResolver.static inject`; the subagent branch of `directoryFor()`
  // reads `remote.subagents` through the accessing context): a cordis Service resolves
  // `this.ctx` through the ACCESSING context (the traceable proxy rebinds
  // `ctx` to the reader), and `directoryFor()` reads `this.ctx.sessions` —
  // with only `modelDirectories` declared that read came back undefined and
  // every `directoryFor` call threw, so the seat entry crashed on first
  // render and the slot boundary abdicated it back to the shipped selector.
  /**
   * takeoverUi seat watchdog (4.4.1, desktop field report): the one-shot
   * mirror read at inject time was not enough — on the real host the seat
   * callback fires when `modelDirectories` starts, which can precede BOTH the
   * settings waist binding (`scopeOf` still undefined) and the mirror fold
   * (status `loading`). A static decision then never seats even with the
   * switch on, and no reload changes it (the service order is the same every
   * boot). Seating becomes an evaluation driven by every input that can move
   * it: the declaration, the waist binding, and each settings change — flip
   * the switch and the panel seats (or abdicates) immediately, no reload.
   */
  let seatDirectories: ModelDirectoriesFace | undefined
  /** The `sessions` face, kept for the chip's projection read (issue #11). */
  let sessionsRef: SessionsFace | undefined
  let seatDeclared = false
  let seatWatched = false
  let seatClaimed: (() => void) | undefined
  let seatWatchOff: (() => void) | undefined
  let seatHandleMemo: {
    getSnapshot?: () => { status?: string; value?: unknown }
    subscribe?: (listener: () => void) => () => void
  } | undefined
  const seatHandle = (): typeof seatHandleMemo => {
    if (seatHandleMemo === undefined && scopeOf !== undefined) {
      seatHandleMemo = tlSettingsScopeOf(scopeOf) as NonNullable<typeof seatHandleMemo>
    }
    return seatHandleMemo
  }
  /**
   * The level the session's last committed request actually carried, read from
   * this plugin's own `tlAutoSchedule` projection (issue #11).
   *
   * Why not the directory's `current.reasoningEffort`: the host derives it from
   * `modelSelection.next` — the selection the NEXT step uses, i.e. the user's
   * intent (`dsh-client-ui-model-selection/src/client/directory.ts:178`). With
   * `auto` picked, `next.reasoningEffort` stays `'auto'` for the whole session,
   * so the chip had no way to show what was really sent. The projection folds
   * the committed `request/header`, which carries the resolved level.
   *
   * Returns `undefined` — never throws — when the projection channel or the
   * projection itself is absent (older hosts, cold sessions). The chip then
   * degrades to the plain intent label.
   * @param sessions - the sessions face captured from the scope inject.
   * @param sessionId - the owning session.
   * @returns the last effective effort id, or undefined.
   */
  const lastEffectiveOf = (sessions: SessionsFace | undefined, sessionId: string): string | undefined => {
    try {
      const face = sessions?.binding(sessionId)?.session?.projections?.faceOf?.('tlAutoSchedule')
      const snapshot = typeof face?.getSnapshot === 'function' ? face.getSnapshot() : undefined
      // The projection face returns the state BARE; the `{ value }` wrapper is
      // the settings-handle shape and read as undefined here (issue #11's
      // symptom back on 4.6.0). See projection-value.ts.
      const raw = projectionValueOf(snapshot)?.['lastEffective']
      return typeof raw === 'string' && raw.length > 0 ? raw : undefined
    } catch {
      // A thrown inject abdicates the seat entry and the shipped selector comes
      // back — never let a cosmetic read do that.
      return undefined
    }
  }
  const takeoverUiOn = (): boolean => {
    const snap = typeof seatHandle()?.getSnapshot === 'function' ? seatHandle()!.getSnapshot!() : undefined
    return snap?.status === 'ready'
      && (snap.value as { takeoverUi?: unknown } | undefined)?.takeoverUi === true
  }
  const seatOptions = (directories: ModelDirectoriesFace): Record<string, unknown> => ({
    name: 'conversation.input.model',
    id: 'context-window-model-panel',
    priority: -1,
    locale: NS,
    inject: (sessionId: string): ModelPanelInjected => {
      // Entry ids of the target plugins: each dsh llm plugin's composition
      // entry id matches its settings namespace (`llm-pi-ai` / `llm-deepseek`).
      // A `directoryFor` failure (odd session shape) must not throw out of
      // the render: a thrown inject abdicates the seat entry — the whole
      // takeover — so degrade to the unavailable face instead.
      let directory: ModelDirectoryFace | undefined
      try {
        directory = directories.directoryFor(sessionId)
      } catch {
        directory = undefined
      }
      return {
        directory,
        // Resolved through the generation waist; by the time a session
        // renders, both deferred injects have long settled.
        piAiScope: scopeOf?.('llm-pi-ai') as never,
        deepseekScope: scopeOf?.('llm-deepseek') as never,
        // The plugin's own settings face: the chip reads the configured
        // level as the user-intent source (issue #5).
        tlScope: scopeOf === undefined ? undefined : tlSettingsScopeOf(scopeOf) as never,
        // The host `subagent` settings namespace (maximum recursion depth and
        // subagent parallelism): a handle for an unserved namespace reports
        // `unavailable` forever, which is the limits row's capability gate.
        subagentScope: scopeOf?.('subagent') as never,
        // Issue #11: the level the last request ACTUALLY carried. The host's
        // `modelSelection.next` (what the directory exposes as `current`) is the
        // user's intent — with `auto` selected it stays `'auto'` forever, so the
        // chip could never show what was really sent. Read our own projection
        // instead; `undefined` on any host without it, and the chip degrades to
        // the plain intent label.
        lastEffectiveEffort: lastEffectiveOf(sessionsRef, sessionId),
        // The footer's agent-team row: the always-stable face above. The row
        // gates on the `agentTeam` projection, not on this face's presence.
        team: teamFace,
      }
    },
  })
  /** Apply the current intent: seat while on, release the seat while off. */
  const evaluateSeat = (): void => {
    if (!seatDeclared || seatDirectories === undefined || scopeOf === undefined) return
    const on = takeoverUiOn()
    if (on && seatClaimed === undefined) {
      try {
        seatClaimed = ctx.slots.register(seatOptions(seatDirectories) as never, ModelPanel) as unknown as (() => void)
      } catch {
        // A host that refuses the late register leaves the shipped selector —
        // the honest degradation is "no takeover", never a broken composer.
        seatClaimed = undefined
      }
    } else if (!on && seatClaimed !== undefined) {
      const claim = seatClaimed
      seatClaimed = undefined
      claim()
    }
  }
  const startSeatWatch = (): void => {
    if (seatWatched) return
    if (scopeOf === undefined || !seatDeclared || seatDirectories === undefined) return
    seatWatched = true
    const handle = seatHandle()
    if (typeof handle?.subscribe === 'function') seatWatchOff = handle.subscribe(() => { evaluateSeat() })
    evaluateSeat()
  }
  ;(ctx as unknown as {
    inject: (
      deps: string[],
      cb: (scope: {
        modelDirectories: ModelDirectoriesFace | undefined
        sessions: SessionsFace | undefined
      }) => void,
    ) => void
  }).inject(['modelDirectories', 'sessions', 'remote', 'remote.session', 'remote.subagents'], (scope) => {
    const directories = scope.modelDirectories
    if (directories === undefined) return
    seatDirectories = directories
    sessionsRef = scope.sessions
    ctx.slots.inject('conversation.input.model', function* () {
      // Reaching the generator proves the seat is declared — late
      // ctx.slots.register from the watch is then legitimate. The yielded
      // function is the fiber's teardown: stop watching, give the shipped
      // ModelSelect back.
      seatDeclared = true
      startSeatWatch()
      yield () => {
        seatWatchOff?.()
        seatWatchOff = undefined
        seatWatched = false
        if (seatClaimed !== undefined) {
          const claim = seatClaimed
          seatClaimed = undefined
          claim()
        }
      }
    })
  })

  /**
   * The agent-team write face, captured on its OWN deferred inject.
   *
   * It must NOT ride the seat's `['modelDirectories','sessions','remote','remote.session','remote.subagents']`
   * dependency set: a missing `remote.agentTeams` would then keep the whole
   * seat unregistered (the 4.4.1 failure mode), and the model takeover would
   * silently disappear on hosts without the agent-team row. A separate inject
   * fires when the service starts and leaves the seat untouched when it never
   * does.
   *
   * `scope['remote']` is read defensively: the remote container may arrive as
   * an empty object on hosts whose remote services start later.
   */
  let teamRemote: TeamRemoteFace | undefined
  scopeInject(['remote', 'remote.agentTeams'], (scope) => {
    const remote = scope['remote'] as { agentTeams?: TeamRemoteFace } | undefined
    if (remote?.agentTeams?.setEnabled !== undefined) teamRemote = remote.agentTeams
  })
  /**
   * The stable face the panel receives: reads the ref per call, so the row
   * starts working whenever the inject lands — no re-registration. Never
   * throws; a missing service or a thrown call becomes the message the row
   * shows inline.
   */
  const teamFace: TeamSwitchFace = {
    setEnabled: async (sessionId: string, enabled: boolean) => {
      const face = teamRemote
      if (face === undefined) return 'agent-team remote is unavailable'
      try {
        const result = await face.setEnabled(sessionId, enabled)
        return result.ok === true ? null : result.error?.message ?? 'agent-team setEnabled failed'
      } catch (error) {
        return error instanceof Error ? error.message : String(error)
      }
    },
  }

  // Effort-trace tab (conversation.view — the dsh-perm-gate history pattern):
  // a run-length timeline of the levels this session's requests actually went
  // out with, folded by the `tlAutoSchedule` projection (stateVersion 3) from
  // the same committed headers the chip's `lastEffective` reads. Its own
  // `sessions` inject on purpose: the tab must not ride the modelDirectories
  // one above (an absent directories service must not cost the tab). On a
  // host that never declared the slot the generator inject simply never
  // fires — the honest degradation is "no tab", like the undischarged
  // dsh-family.tab inject.
  ;(ctx as unknown as {
    inject: (
      deps: string[],
      cb: (scope: { sessions?: SessionsFace | undefined }) => void,
    ) => void
  }).inject(['sessions'], (scope) => {
    const sessions = scope.sessions
    ctx.slots.inject('conversation.view', function* () {
      yield ctx.slots.register({
        name: 'conversation.view',
        id: 'dsh-thinking-levels.effort-trace',
        order: 25,
        label: () => t('trace.label'),
        locale: NS,
        inject: (sessionId: string | undefined) => ({ sessionId, sessions, tFallback: t }),
      }, EffortTrace)
    }) as unknown
  })

  // Family settings section (see the SlotMap note above): the contributor
  // ledger is projected exactly like the built-in Plugins section projects its
  // tab ledger (cache until ledger/locale revision bumps, so useSyncExternalStore
  // sees a stable snapshot).
/** Registrant labels arrive as a string or a locale thunk; unwrap either.
 * A throwing thunk (e.g. a contributor whose label touches a service its own
 * inject never declared) must not kill the whole tab-ledger projection — fall
 * back to the entry id. */
const resolveLabel = (label: unknown, fallback = ''): string => {
  try {
    if (typeof label === 'function') return (label as () => string)() || fallback
    if (typeof label === 'string') return label
  } catch { /* bad contributor label — degrade to the fallback */ }
  return fallback
}

  let tabsVersion = -1
  let tabsRevision = -1
  let tabs: readonly FamilyTabEntry[] = []

  // Direct-mount face for contributor tabs on hosts whose settings shell does
  // not deliver renderSlot (≤0.1.6): the raw ledger records carry the
  // contributor's component and inject face on every line, so the section can
  // mount the active tab itself. Every failure mode (entry gone mid-render, a
  // throwing inject, a host without the raw view) degrades to an empty panel —
  // never a thrown render.
  const renderContributor = (id: string): ReactNode => {
    try {
      const entry = (ctx.slots.entries('dsh-family.tab') as readonly FamilyLedgerEntry[])
        .find(candidate => candidate.options.id === id)
      if (entry === undefined || entry.component === undefined) return null
      const injected = typeof entry.inject === 'function'
        ? entry.inject() as Record<string, unknown> | undefined
        : undefined
      return createElement(entry.component, (injected ?? {}) as Record<string, unknown>)
    } catch {
      return null
    }
  }

  const sectionInjected = (): FamilySectionInjected => ({
    // The settings namespace IS the composition entry id — the include row id
    // the shipped cordis.patch.yml inserts (`dsh-thinking-levels`), NOT this
    // plugin's locale NS. The host keys configForms by that id; a handle for
    // any other string reports `unavailable` forever. Generation-probed: ≤0.1.6
    // hosts register the section as `thinking-levels` (see tlSettingsScopeOf).
    scope: tlSettingsScopeOf(scopeOf!) as never,
    piAiScope: scopeOf!('llm-pi-ai') as never,
    // The official DeepSeek section: the card's context editor when the seat
    // takeover is off (4.4.0).
    deepseekScope: scopeOf!('llm-deepseek') as never,
    // The compaction-basic section (N6): the per-model threshold editor. Absent
    // namespace / no `modelPolicies` key → the section renders nothing.
    compactionScope: scopeOf!('dsh-compaction-basic') as never,
    // The transport's entry id changed shape across its packaging history
    // (`dsh-llm-openai-completions` in the 0.4.0 fragment; earlier manual
    // installs used the short form): settle on whichever namespace the host's
    // describe document actually carries.
    ocScope: ocTransportScopeOf(scopeOf!) as never,
    // ≤0.1.6 stand-ins for owner props the settings shell there doesn't
    // deliver (see family-tab.tsx): the apply-time EAGER binder stands in for
    // the host's PropsLocale `t`, and the direct-mount face stands in for
    // renderSlot. Both are ignored on shells that provide the real props.
    tFallback: t,
    renderContributor,
    hooks: {
      tabs: {
        getSnapshot: () => {
          const version = ctx.slots.getVersion('dsh-family.tab')
          const revision = ctx.locale.getSnapshot().revision
          if (version !== tabsVersion || revision !== tabsRevision) {
            tabsVersion = version
            tabsRevision = revision
            tabs = ctx.slots.entries('dsh-family.tab')
              .map(entry => ({
                id: entry.options.id ?? '',
                order: entry.options.order ?? 0,
                label: resolveLabel(entry.options.label, entry.options.id ?? ''),
              }))
              .sort((a, b) => a.order - b.order)
          }
          return tabs
        },
        subscribe: (listener) => {
          const offLedger = ctx.slots.subscribe('dsh-family.tab', listener)
          const offLocale = ctx.locale.subscribe(listener)
          return () => {
            offLedger()
            offLocale()
          }
        },
      },
    },
  })

/** ≤0.1.6 legacy card seat (settings.plugin.item) RETIRED (2026-10-08 family
 * insection round 2): the 思考档位 card duplicated the family-tab card on the
 * ≤0.1.5 plugins page — all plugin settings now live only in the 起子插件设置
 * family tab. The legacy scope namespace (`thinking-levels`) remains what the
 * family-tab card reads via `scopeOf` below. */

  /** 0.1.7+/0.2.0 surfaces: family section, plugins-page card, context ring.
   * Generation-neutral in practice (route A, 2026-10): the `settings.section`
   * entry and its children declaration exist on every host line (the perm-gate
   * placeholder render proved the 0.1.5 shell consumes client-contributed
   * section bodies), so the settingsScope waist below calls this too — its
   * `plugins.bundle.config` inject idles harmlessly where the slot is never
   * declared (0.1.7 and older).
   *
   * Election note (2026-10-08 T20-a revision): the old "priority-0 head +
   * priority-10 shadow" assumption is dead — ≤0.1.7 shells list EVERY same-id
   * entry as its own nav row, so TL + guard double registration showed TWO
   * 起子插件设置 rows on all five farm cells. Guard now defers FAMILY_YIELD_MS
   * after the declaration and stands down when this entry is already seated;
   * symmetric guard here: if a dsh-family entry is somehow already in the
   * ledger when our factory fires (host-native surface, future rival), we
   * stand down too — exactly one owner, whichever path seated first.
   *
   * Declare-or-withdraw (2026-10-14): seating this entry WITHOUT the children
   * table used to be the fallback, and it was the worst possible outcome — a
   * childless container still claims the nav row (so every later claimant sees
   * "dsh-family already seated" and stands down) while `dsh-family.tab` stays
   * undeclared, so every member card silently disappears and only our own tab
   * renders. One crippled seat therefore poisons the whole family for the rest
   * of the boot. Losing the declaration now means losing the section: we yield
   * instead of seating a body that cannot host anyone's tabs.
   *
   * Rank: this plugin heads the ladder at rank 0 — and it defers like every other
   * claimant instead of seating synchronously. Putting the head on the same derived
   * formula (200 + 0 * 900 = 200ms) keeps it strictly ahead of guard (1100ms),
   * steward (3800ms) and mcp-registry (4700ms) while leaving no special case that
   * only this repo obeys, and no rank constant that exists purely to satisfy
   * `--check`. The single source of truth for those numbers is
   * `mine-dsh-plugins/_tools/family-rank.mjs` (offline, GitHub stars + npm
   * downloads) — never re-derive them by feel in a comment. */
  /**
   * 家族接管分级：本插件 rank 0，但与其他候选**走同一派生式**（不例外地同步坐位），
   * 尝试延迟 = BASE + RANK * STEP = 200ms，仍严格早于 guard(1100)/steward(3800)/mcp(4700)。
   * 唯一真源是 `mine-dsh-plugins/_tools/family-rank.mjs`，不得在注释/代码里另行推数。 */
  const FAMILY_CLAIM_RANK = 0
  const FAMILY_CLAIM_BASE_MS = 200
  const FAMILY_CLAIM_STEP_MS = 900
  const FAMILY_CLAIM_DELAY_MS = FAMILY_CLAIM_BASE_MS + FAMILY_CLAIM_RANK * FAMILY_CLAIM_STEP_MS

  function registerModernSurface(): void {
    if (scopeOf === undefined) return
    // Idempotence latch: both the configForms and the settingsScope waist call
    // this, and a second call would double-inject `settings.section` (same id,
    // same priority → the host throws) and double-register the bundle card and
    // the input ring. One seating per client load, whichever service dispatches first.
    if (modernSurfaceClaimed) return
    modernSurfaceClaimed = true
    ctx.slots.inject('settings.section', function* () {
      console.log('[dsh-thinking-levels] settings.section factory fired (declared)')
      // 分级时刻再查账本（与 guard/steward/mcp 同一机制）：声明事件内同步抢位在
      // 本家能赢，只是因为它 rank 0——把「谁先」交给派生式而不是交给运气。
      let claimed: (() => void) | undefined
      const timer = setTimeout(() => {
        if (ctx.slots.entries('settings.section').some(e => e.options.id === 'dsh-family')) {
          console.log('[dsh-thinking-levels] settings.section: dsh-family already seated — stand down')
          return
        }
        const base = {
          name: 'settings.section',
          id: 'dsh-family',
          order: 40,
          label: () => t('family.title'),
          locale: NS,
          inject: sectionInjected,
        }
        try {
          claimed = ctx.slots.register({
            ...base,
            children: { 'dsh-family.tab': { kind: 'list', scope: 'root' } },
          }, FamilySettingsSection) as unknown as (() => void) | undefined
          console.log('[dsh-thinking-levels] settings.section: family takeover registered (children declared)')
        } catch (error) {
          // Declare-or-withdraw: the children table is held by someone else, so a
          // section seated here could not render a single member tab. Withdraw
          // (no registration) and let the holder serve the family.
          console.log('[dsh-thinking-levels] settings.section: children claim lost — withdrawing ('
            + (error instanceof Error ? error.message : String(error)) + ')')
        }
      }, FAMILY_CLAIM_DELAY_MS)
      yield () => {
        clearTimeout(timer)
        if (typeof claimed === 'function') claimed()
      }
    })

    // Plugins-page configuration card (DSH 0.2.0): same component and same
    // inject factory as the family section above, so both surfaces stay one
    // source of truth. On 0.1.7 hosts the slot is never declared and this
    // inject idles harmlessly.
    ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
      name: 'plugins.bundle.config',
      key: 'dsh-thinking-levels',
      locale: NS,
      inject: sectionInjected,
    }, FamilySettingsSection))

    // Context-capacity check ring (conversation.input.right): restores the
    // CHECK the model-seat takeover removed. The projection seat arrives via
    // the slot's injected props; hosts without it render nothing (the ring is
    // a 0.2.0 feature — on the ≤0.1.6 lines the seat props lack the hook).
  }

  // Projection data hook (conversation.input.right): this seat's entries DO
  // receive the session projection hook (better-er/dsh-cache-billing proved
  // the injection there); the model seat does not. The zero-size hook mirrors
  // every push into the module store the ring reads.
  ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
    name: 'conversation.input.right',
    id: 'projection-data-hook',
    order: 9,
  }, ProjectionDataHook))

  // Generation waist (registered last — the callbacks reach the definitions
  // above): whichever settings channel the host provides becomes the one scope
  // factory. Faces are structurally identical (getSnapshot / subscribe / set /
  // unset) — 0.1.7's ConfigForm handle mirrors the ≤0.1.6 settingsScope
  // field-for-field. A host missing a generation's service never fires that
  // callback, so exactly one path registers its surface.
  scopeInject.call(ctx, ['configForms'], (scope) => {
    const forms = scope.configForms as { get: <T>(entryId: string) => T } | undefined
    if (forms === undefined) return
    scopeOf = (<T,>(ns: string) => forms.get<T>(ns)) as typeof scopeOf
    registerModernSurface()
    // The waist may bind AFTER the seat declaration (the desktop boot order
    // that made the static gate fail) — the watch starts here too.
    startSeatWatch()
  })
  scopeInject.call(ctx, ['settingsScope'], (scope) => {
    const settingsScope = scope.settingsScope as
      | { bind: <T>(spec: { namespace: string }) => T }
      | undefined
    if (settingsScope === undefined) return
    scopeOf = (<T,>(ns: string) => settingsScope.bind<T>({ namespace: ns })) as typeof scopeOf
    // Route A (family-tab ledger, 2026-10): the family section body used to be
    // configForms-only, leaving ≤0.1.6 hosts with session-guard's nav-level
    // takeover and an EMPTY section body. The section entry itself is
    // generation-neutral — the component self-degrades where the shell omits
    // the owner props (tFallback / hooks-compartment polling / direct-mount
    // contributor render).
    registerModernSurface()
    startSeatWatch()
  })
}
