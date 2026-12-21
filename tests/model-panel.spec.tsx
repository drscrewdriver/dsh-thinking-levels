/**
 * Issue-facing UI regressions for 4.4.0:
 * - issue #5: the trigger chip shows the user INTENT (auto), with the step's
 *   resolved level demoted to a secondary `→ <level>` hint — never a bare
 *   resolved value in place of the chosen auto;
 * - issue #3: the takeover popup carries a search row (>4 models, the shipped
 *   rule) filtering name/id case-insensitively while keeping grouping;
 * - issue #2: the api-type gate helper behind the capability card's disabled
 *   controls (responses protocols refuse the thinking-compat write wholesale);
 * - issue #6: thinking itself is protocol-neutral, so its declaration must be
 *   writable on every protocol while only the completions-only compat fields
 *   stay gated.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { ModelPanel } from '../src/client/model-panel.tsx'
import { EffortSlider } from '../src/client/effort-slider/index.tsx'
import { ProjectionDataHook } from '../src/client/context-ring.tsx'
import { completionsCompatConfigurable, effortCompatConfigurable, writeThinkingRow } from '../src/client/card.tsx'
import { RUNNER_IDS } from '../src/slider-appearance.ts'

// Node environment: the open popup's outside-click listener is the only
// `document` touch on this render path — a two-method stub keeps the spec off
// a jsdom dependency.
;(globalThis as { document?: unknown }).document = {
  addEventListener: () => {},
  removeEventListener: () => {},
  // ContextRing sniffs the page language for its zh/en readout.
  documentElement: { lang: 'en' },
  // The effort slider injects its theme sheet once into document.head.
  getElementById: () => null,
  createElement: () => ({ id: '', textContent: '' }),
  head: { appendChild: () => {} },
  body: { hasAttribute: () => false },
}

const identity = (key: string): string => key

function inertScope(snapshot: unknown): unknown {
  return {
    getSnapshot: () => snapshot,
    subscribe: () => () => {},
    set: () => Promise.resolve(true),
    unset: () => Promise.resolve(true),
  }
}

const piSnapshot = {
  status: 'ready', value: {}, revision: 1, writable: true, base: {}, user: { providers: {} }, mode: 'host',
}
const dsSnapshot = {
  status: 'ready', value: { models: [] }, revision: 1, writable: true, base: {}, user: {}, mode: 'host',
}

/** Six models across two groups — over the `> 4` search threshold. */
function makeDirectory(
  currentEffort: string | undefined,
  select: (selection: Record<string, unknown>) => Promise<unknown> = () => Promise.resolve(),
): unknown {
  const state = {
    status: 'ready',
    error: null,
    current: {
      provider: 'p1',
      model: 'm1',
      ...(currentEffort === undefined ? {} : { reasoningEffort: currentEffort }),
    },
    groups: [
      {
        id: 'p1',
        name: 'Provider One',
        models: [
          {
            id: 'm1',
            name: 'Alpha One',
            reasoning: {
              defaultEffort: 'high',
              efforts: [
                { id: 'auto', name: 'Auto' },
                { id: 'low', name: 'Low' },
                { id: 'high', name: 'High' },
              ],
            },
          },
          { id: 'm2', name: 'Alpha Two' },
          { id: 'm3', name: 'Alpha Three' },
        ],
      },
      {
        id: 'p2',
        name: 'Provider Two',
        models: [
          { id: 'b1', name: 'Beta One' },
          { id: 'b2', name: 'Beta Two' },
          { id: 'b3', name: 'Beta Three' },
        ],
      },
    ],
  }
  return {
    store: { subscribe: () => () => {}, getSnapshot: () => state },
    load: () => Promise.resolve(),
    select,
  }
}

/** The subset of the react-test-renderer instance surface this spec walks. */
interface RendererFace {
  toJSON(): unknown
  root: unknown
}

interface InstanceFace {
  props: Record<string, unknown>
}

/** Extra seat surfaces: the team write face and the session standard hooks. */
interface SeatExtras {
  team?: { setEnabled: (sessionId: string, enabled: boolean) => Promise<string | null> }
  subagentScope?: unknown
  tlScope?: unknown
  useProjection?: (key: string) => unknown
  useSession?: (select: (session: { subagent?: unknown }) => unknown) => unknown
  useSessions?: (select: (state: { byId?: Record<string, { origin?: string }> }) => unknown) => unknown
}

function renderPanel(
  currentEffort: string | undefined,
  tlValue: Record<string, unknown>,
  extras: SeatExtras = {},
  directory?: unknown,
): RendererFace {
  const element = createElement(ModelPanel as never, {
    directory: directory ?? makeDirectory(currentEffort),
    piAiScope: inertScope(piSnapshot),
    deepseekScope: inertScope(dsSnapshot),
    tlScope: inertScope({ status: 'ready', value: tlValue, revision: 1, writable: true, base: {}, user: {}, mode: 'host' }),
    sessionId: 's1',
    t: identity,
    ...extras,
  } as never)
  let renderer: RendererFace | undefined
  act(() => { renderer = create(element) as unknown as RendererFace })
  if (renderer === undefined) throw new Error('renderer not captured')
  return renderer
}

/** Mount the projection data hook that normally rides the same slot as the panel. */
function mountProjection(useProjection: (key: string) => unknown): RendererFace {
  let renderer: RendererFace | undefined
  act(() => {
    renderer = create(createElement(ProjectionDataHook as never, { useProjection } as never)) as unknown as RendererFace
  })
  if (renderer === undefined) throw new Error('projection renderer not captured')
  return renderer
}

const json = (renderer: RendererFace): string => JSON.stringify(renderer.toJSON())

const find = (renderer: RendererFace, props: Record<string, unknown>): InstanceFace =>
  (renderer.root as { findByProps: (match: Record<string, unknown>) => InstanceFace }).findByProps(props)

describe('ModelPanel trigger chip (issue #5)', () => {
  it('shows auto (the intent) with the resolved level demoted to a hint when the scheduler masked it', () => {
    const text = json(renderPanel('low', { level: 'auto' }))
    expect(text).toContain('Auto')
    expect(text).toContain('→ Low')
  })

  it('shows auto without a hint when the merged value itself is the mask (persisted pending)', () => {
    const text = json(renderPanel('auto', { level: 'auto' }))
    expect(text).toContain('Auto')
    expect(text).not.toContain('→ ')
  })

  it('keeps a fixed configured level rendering the plain level', () => {
    const text = json(renderPanel(undefined, { level: 'high' }))
    expect(text).toContain('High')
    expect(text).not.toContain('→ ')
  })
})

describe('ModelPanel popup search (issue #3)', () => {
  it('appears once the catalog passes four models and filters by name (case-insensitive), keeping groups', () => {
    const renderer = renderPanel('auto', { level: 'auto' })
    expect(json(renderer)).not.toContain('panel.search.placeholder')
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    expect(json(renderer)).toContain('panel.search.placeholder')
    const input = find(renderer, { placeholder: 'panel.search.placeholder' })
    const type = (value: string): void => {
      act(() => {
        ;(input.props.onChange as (event: { currentTarget: { value: string } }) => void)({ currentTarget: { value } })
      })
    }
    type('beta')
    // 'Alpha One' also rides the (always-present) trigger label — the popup
    // rows are proven by the other names and the group headers.
    expect(json(renderer)).toContain('Beta One')
    expect(json(renderer)).not.toContain('Alpha Two')
    expect(json(renderer)).not.toContain('Provider One')
    type('')
    // Cleared: both groups ride the full list again (rows fold back under
    // their collapsed headers — the headers are the visible truth).
    expect(json(renderer)).toContain('Provider One')
    expect(json(renderer)).toContain('Provider Two')
    expect(json(renderer)).not.toContain('model.panel.empty')
    type('alpha')
    expect(json(renderer)).toContain('Alpha Two')
    type('zzz')
    expect(json(renderer)).toContain('model.panel.empty')
  })
})

describe('completionsCompatConfigurable (issues #2/#6)', () => {
  it('allows openai-completions and the absent-api default', () => {
    expect(completionsCompatConfigurable({ providerId: 'p', index: 0, model: {}, modelId: 'm', providerApi: 'openai-completions' })).toBe(true)
    expect(completionsCompatConfigurable({ providerId: 'p', index: 0, model: {}, modelId: 'm' })).toBe(true)
  })

  it('gates the responses protocols', () => {
    expect(completionsCompatConfigurable({ providerId: 'p', index: 0, model: {}, modelId: 'm', providerApi: 'openai-responses' })).toBe(false)
    expect(completionsCompatConfigurable({ providerId: 'p', index: 0, model: {}, modelId: 'm', providerApi: 'azure-openai-responses' })).toBe(false)
    expect(completionsCompatConfigurable({ providerId: 'p', index: 0, model: {}, modelId: 'm', providerApi: 'anthropic-messages' })).toBe(false)
  })

  it('keeps the 4.4.x alias wired to the same gate', () => {
    expect(effortCompatConfigurable).toBe(completionsCompatConfigurable)
  })
})

/**
 * Issue #6: thinking is the prerequisite of the effort selector, so its
 * declaration must be writable on all three protocol families. Only the
 * completions-only `thinkingFormat` autofill is protocol-gated — writing it on
 * a Responses/Anthropic route would make the host reject the whole providers
 * payload.
 */
describe('writeThinkingRow (issue #6)', () => {
  const entry = (providerApi?: string): Parameters<typeof writeThinkingRow>[0] => ({
    providerId: 'p',
    index: 0,
    model: {},
    modelId: 'm',
    ...(providerApi === undefined ? {} : { providerApi }),
  })

  it('declares thinking on every protocol through reasoningEfforts', () => {
    for (const api of ['openai-completions', 'openai-responses', 'anthropic-messages'] as const) {
      const row: Record<string, unknown> = {}
      writeThinkingRow(entry(api), row, true)
      expect(row['reasoningEfforts']).toMatchObject({ high: 'high' })
    }
  })

  // `off: null` marks the level UNSUPPORTED to pi-ai (getSupportedThinkingLevels
  // drops it), which is the completions transport's "send nothing" toggle. On a
  // pi-ai-served non-completions route that would leave thinking permanently
  // on, so `off` keeps the providers' own no-reasoning token instead.
  it('keeps off selectable on non-completions protocols, null on completions', () => {
    const completions: Record<string, unknown> = {}
    writeThinkingRow(entry('openai-completions'), completions, true)
    expect(completions['reasoningEfforts']).toEqual({ off: null, high: 'high' })

    for (const api of ['openai-responses', 'anthropic-messages'] as const) {
      const row: Record<string, unknown> = {}
      writeThinkingRow(entry(api), row, true)
      expect(row['reasoningEfforts']).toEqual({ off: 'none', high: 'high' })
    }
  })

  it('writes the completions-only qwen format only on openai-completions', () => {
    const completions: Record<string, unknown> = {}
    writeThinkingRow(entry('openai-completions'), completions, true)
    expect(completions['compat']).toEqual({ thinkingFormat: 'qwen-chat-template' })

    for (const api of ['openai-responses', 'anthropic-messages'] as const) {
      const row: Record<string, unknown> = {}
      writeThinkingRow(entry(api), row, true)
      expect(row['compat']).toBeUndefined()
    }
  })

  it('keeps effort-capable rows format-free and never clobbers an explicit format', () => {
    const explicit: Record<string, unknown> = { compat: { thinkingFormat: 'qwen' } }
    writeThinkingRow(entry('openai-completions'), explicit, true)
    expect((explicit['compat'] as Record<string, unknown>)['thinkingFormat']).toBe('qwen')

    const effort: Record<string, unknown> = { compat: { supportsReasoningEffort: true } }
    writeThinkingRow(entry('openai-completions'), effort, true)
    expect(effort['reasoningEfforts']).toEqual({ high: 'high' })
    expect((effort['compat'] as Record<string, unknown>)['thinkingFormat']).toBeUndefined()
  })

  it('turns thinking off with reasoningEfforts: false and no compat write', () => {
    const row: Record<string, unknown> = { compat: {} }
    writeThinkingRow(entry('anthropic-messages'), row, false)
    expect(row['reasoningEfforts']).toBe(false)
    expect(row['compat']).toEqual({})
  })
})

/**
 * The agent-team footer row (the re-drawn official `ui-agent-team` summary):
 * it sits at the bottom of the takeover popup — after the scrolling model
 * groups, before the error banner — and disappears entirely when the host
 * cannot support it.
 */
describe('ModelPanel agent-team footer', () => {
  const teamStub = {
    setEnabled: () => Promise.resolve(null),
  }

  it('renders the team row below the model groups once the popup is open', () => {
    const renderer = renderPanel('auto', { level: 'auto' }, {
      team: teamStub,
      useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined),
      useSession: () => false,
      useSessions: () => false,
    })
    expect(json(renderer)).not.toContain('panel.team.label')
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    const text = json(renderer)
    expect(text).toContain('panel.team.label')
    expect(text).toContain('panel.team.description')
    // Order: the model groups come first, the footer row last (it is a fixed
    // footer outside the scrolling list, never interleaved with the models).
    expect(text.indexOf('Provider One')).toBeLessThan(text.indexOf('panel.team.label'))
    expect(text.indexOf('Alpha One')).toBeLessThan(text.indexOf('panel.team.label'))
  })

  it('keeps the popup intact and omits the row on a host without the session hooks (≤0.2.1)', () => {
    // The batch absence: no `useProjection`/`useSession`/`useSessions` — the
    // whole `ui-session` client half is missing there. The panel must render
    // exactly as before (no `not a function`), with no footer row.
    const renderer = renderPanel('auto', { level: 'auto' }, { team: teamStub })
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    const text = json(renderer)
    expect(text).toContain('Provider One')
    expect(text).toContain('Alpha One')
    expect(text).not.toContain('panel.team.label')
    expect(text).not.toContain('not a function')
  })

  it('omits the row when the agentTeam projection is absent while remote is present', () => {
    const renderer = renderPanel('auto', { level: 'auto' }, {
      team: teamStub,
      useProjection: () => undefined,
      useSession: () => false,
      useSessions: () => false,
    })
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    expect(json(renderer)).not.toContain('panel.team.label')
  })
})

/**
 * The subagent delegation-limits row: the same fixed footer, directly below
 * the agent-team row. Its capability gate is the `subagent` namespace handle;
 * failed writes surface through the panel toast.
 */
describe('ModelPanel subagent-limits footer', () => {
  function limitsScope(value: unknown, accepted = true): unknown {
    const snapshot = { status: 'ready', value, revision: 2, writable: true, base: value, user: {}, mode: 'host' }
    return {
      getSnapshot: () => snapshot,
      subscribe: () => () => {},
      set: () => Promise.resolve(accepted),
      unset: () => Promise.resolve(true),
    }
  }
  const teamStub = { setEnabled: () => Promise.resolve(null) }
  const flush = async (): Promise<void> => {
    await act(async () => { for (let i = 0; i < 6; i += 1) await Promise.resolve() })
  }

  it('renders the two limit cells right below the agent-team row', () => {
    const renderer = renderPanel('auto', { level: 'auto' }, {
      team: teamStub,
      useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined),
      useSession: () => false,
      useSessions: () => false,
      subagentScope: limitsScope({ maxDepth: 3, maxActiveSubagents: 8 }),
    })
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    const text = json(renderer)
    expect(text).toContain('panel.team.label')
    expect(text).toContain('subagentMaxDepth')
    expect(text).toContain('subagentMaxActive')
    expect(text.indexOf('panel.team.label')).toBeLessThan(text.indexOf('subagentMaxDepth'))
    expect(text.indexOf('Provider One')).toBeLessThan(text.indexOf('subagentMaxDepth'))
    expect(text).toContain('"data-limit-value":"3"')
    expect(text).toContain('"data-limit-value":"8"')
  })

  it('keeps the footer unchanged when the host serves no subagent namespace', () => {
    const renderer = renderPanel('auto', { level: 'auto' }, {
      team: teamStub,
      useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined),
      useSession: () => false,
      useSessions: () => false,
    })
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    expect(json(renderer)).not.toContain('subagentMaxDepth')
  })

  it('shows a failed limits write through the panel toast', async () => {
    const renderer = renderPanel('auto', { level: 'auto' }, {
      subagentScope: limitsScope({ maxDepth: 2, maxActiveSubagents: 4 }, false),
    })
    const trigger = find(renderer, { 'aria-haspopup': 'dialog' })
    act(() => { (trigger.props.onClick as () => void)() })
    act(() => { (find(renderer, { 'data-limit-field': 'maxDepth' }).props.onClick as () => void)() })
    const slider = find(renderer, { 'data-limit-slider': 'maxDepth' })
    act(() => {
      (slider.props.onInput as (event: { currentTarget: { value: string } }) => void)({ currentTarget: { value: '4' } })
    })
    act(() => { (find(renderer, { 'data-limit-slider': 'maxDepth' }).props.onPointerUp as () => void)() })
    await flush()
    const text = json(renderer)
    expect(text).toContain('saveFailed')
    expect(text).toContain('"data-model-toast":1')
    expect(text).toContain('"data-limit-readout":"maxDepth"},"children":["2"]')
  })
})

describe('ModelPanel context ring (issue #16)', () => {
  const useProjection = (key: string): unknown =>
    key === 'contextPressure' ? { pressureTokens: 75000, contextWindow: 100000 } : undefined

  function renderWithRing(tlValue: Record<string, unknown>): RendererFace {
    mountProjection(useProjection)
    return renderPanel('high', { level: 'high', ...tlValue }, { useProjection })
  }

  it('renders the ring by default and when contextRing is true', () => {
    expect(json(renderWithRing({}))).toContain('ring.aria')
    expect(json(renderWithRing({ contextRing: true }))).toContain('ring.aria')
  })

  it('omits the ring when contextRing is false', () => {
    expect(json(renderWithRing({ contextRing: false }))).not.toContain('ring.aria')
  })

  it('lets the root wrap and the trigger shrink without squeezing the ring', () => {
    const renderer = renderWithRing({})
    const root = renderer.toJSON() as { props: { style: Record<string, unknown> } }
    expect(root.props.style.flexWrap).toBe('wrap')
    expect(root.props.style.minWidth).toBe(0)
    expect(root.props.style.flex).toBe('0 1 auto')
    expect(root.props.style.maxWidth).toBe('100%')
    const trigger = find(renderer, { 'aria-label': 'model.panel.choose' })
    expect((trigger.props.style as Record<string, unknown>).flex).toBe('1 1 160px')
    expect((trigger.props.style as Record<string, unknown>).minWidth).toBe(0)
  })
})

describe('ModelPanel effort switch: optimistic pick (4.17.20)', () => {
  const flush = async (): Promise<void> => {
    await act(async () => { for (let i = 0; i < 6; i += 1) await Promise.resolve() })
  }

  it('updates the slider/chip immediately and stays enabled while directory.select is in flight; failure rolls back', async () => {
    const calls: Record<string, unknown>[] = []
    let rejectSelect: ((error: Error) => void) | undefined
    const select = (selection: Record<string, unknown>): Promise<unknown> => new Promise((_resolve, reject) => {
      calls.push(selection)
      rejectSelect = reject
    })
    const directory = makeDirectory('low', select)
    const renderer = renderPanel('low', { level: 'low' }, {}, directory)
    // Open the popup, expand the provider, then the active line's effort editor.
    const trigger = (renderer.root as { findAllByProps: (m: Record<string, unknown>) => InstanceFace[] })
      .findAllByProps({ 'aria-haspopup': 'dialog' })[0]
    act(() => { (trigger?.props.onClick as () => void)() })
    const providerToggle = (renderer.root as { findAllByProps: (m: Record<string, unknown>) => InstanceFace[] })
      .findAllByProps({ 'aria-expanded': false })
      .find(candidate => candidate.props['aria-label'] === undefined)
    act(() => { (providerToggle?.props.onClick as () => void)() })
    const chips = (renderer.root as { findAllByProps: (m: Record<string, unknown>) => InstanceFace[] })
      .findAllByProps({ 'aria-label': 'input.effort.title' })
    const chip = chips.find(candidate => typeof candidate.props.onClick === 'function')
    act(() => { (chip?.props.onClick as (event: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
    const slider = (renderer.root as { findAllByType: (type: unknown) => InstanceFace[] })
      .findAllByType(EffortSlider)[0]
    expect(slider?.props.disabled).toBe(false)
    act(() => { (slider?.props.onCommit as (id: string) => void)('high') })
    // Optimistic: the chip and slider read the picked stop before the host resolves.
    expect(calls).toEqual([{ provider: 'p1', model: 'm1', reasoningEffort: 'high' }])
    expect(json(renderer)).toContain('"aria-valuenow":2')
    expect((renderer.root as { findAllByType: (type: unknown) => InstanceFace[] })
      .findAllByType(EffortSlider)[0]?.props.disabled).toBe(false)
    // Host refusal: the optimistic pick rolls back to the previous stop and surfaces a toast.
    await act(async () => { rejectSelect?.(new Error('refused')) })
    await flush()
    const after = (renderer.root as { findAllByType: (type: unknown) => InstanceFace[] })
      .findAllByType(EffortSlider)[0]
    expect(after?.props.value).toBe('low')
    expect(json(renderer)).toContain('panel.team.failed')
    expect(json(renderer)).toContain('"data-model-toast":1')
  })
})

describe('ModelPanel sliderModelRing (RS-15)', () => {
  const triggerOf = (renderer: RendererFace): InstanceFace => find(renderer, { 'aria-label': 'model.panel.choose' })

  it('默认关闭：data-model-ring=off 且触发按钮不带彩环 boxShadow', () => {
    const renderer = renderPanel('high', { level: 'high' })
    const trigger = triggerOf(renderer)
    expect(trigger.props['data-model-ring']).toBe('off')
    expect((trigger.props.style as Record<string, unknown>).boxShadow).toBeUndefined()
  })

  it('开启后按钮 data-model-ring=on，环色取当前档位在三段配色里的插值', () => {
    const low = renderPanel('low', {
      level: 'low', sliderModelRing: true,
      sliderColorStart: '#12d1a0', sliderColorMid: '#4a84ff', sliderColorMax: '#c04bff',
    })
    const lowTrigger = triggerOf(low)
    expect(lowTrigger.props['data-model-ring']).toBe('on')
    expect((lowTrigger.props.style as Record<string, unknown>).boxShadow).toBe('0 0 0 2px #4a84ff, 0 0 10px #4a84ff')

    const high = renderPanel('high', {
      level: 'high', sliderModelRing: true,
      sliderColorStart: '#12d1a0', sliderColorMid: '#4a84ff', sliderColorMax: '#c04bff',
    })
    const highTrigger = triggerOf(high)
    expect((highTrigger.props.style as Record<string, unknown>).boxShadow).toBe('0 0 0 2px #c04bff, 0 0 10px #c04bff')
  })

  it('未设自定义配色时借用当前主题代表色，并随主题切换', () => {
    const radiation = renderPanel('high', { level: 'high', sliderModelRing: true, sliderTheme: 'radiation' })
    expect((triggerOf(radiation).props.style as Record<string, unknown>).boxShadow).toBe('0 0 0 2px #c04bff, 0 0 10px #c04bff')
    const harness = renderPanel('high', { level: 'high', sliderModelRing: true, sliderTheme: 'harness' })
    expect((triggerOf(harness).props.style as Record<string, unknown>).boxShadow).toBe('0 0 0 2px #b6ecff, 0 0 10px #b6ecff')
  })
})

/* ── per-model thumb overrides (sliderThumbByModel) ─────────────────────── */

interface AnyInstance { props: Record<string, unknown> }

function makeThumbDirectory(): unknown {
  const reasoning = {
    defaultEffort: 'high',
    efforts: [{ id: 'auto', name: 'Auto' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }],
  }
  const state = {
    status: 'ready',
    error: null,
    current: { provider: 'deepseek-official', model: 'deepseek-v4', reasoningEffort: 'high' },
    groups: [
      { id: 'deepseek-official', name: 'DeepSeek', models: [{ id: 'deepseek-v4', name: 'DeepSeek V4', reasoning }] },
      { id: 'zhipu', name: 'Zhipu', models: [{ id: 'glm-4.6', name: 'GLM-4.6', reasoning }] },
      { id: 'moonshot', name: 'Moonshot', models: [{ id: 'kimi-k2', name: 'Kimi K2', reasoning }] },
    ],
  }
  return {
    store: { subscribe: () => () => {}, getSnapshot: () => state },
    load: () => Promise.resolve(),
    select: () => Promise.resolve(),
  }
}

/** A writable tlScope whose snapshot value follows accepted `set` calls. */
function makeThumbScope(initial: Record<string, unknown>, accept: () => boolean = () => true) {
  const calls: { field: string; value: unknown }[] = []
  const snap: {
    status: string
    value: Record<string, unknown>
    revision: number
    writable: boolean
    base: Record<string, unknown>
    user: Record<string, unknown>
    mode: string
  } = {
    status: 'ready', value: { ...initial }, revision: 1, writable: true, base: {}, user: {}, mode: 'host',
  }
  const scope = {
    getSnapshot: () => snap,
    subscribe: () => () => {},
    set: (field: string, value: unknown) => {
      calls.push({ field, value })
      if (!accept()) return Promise.resolve(false)
      snap.value = { ...snap.value, [field]: value }
      snap.revision += 1
      return Promise.resolve(true)
    },
    unset: () => Promise.resolve(true),
  }
  return { scope, calls, snap }
}

describe('ModelPanel per-model thumb picker (sliderThumbByModel)', () => {
  const flush = async (): Promise<void> => {
    await act(async () => { for (let i = 0; i < 8; i += 1) await Promise.resolve() })
  }
  const rootOf = (renderer: RendererFace) => renderer.root as {
    findAllByProps: (m: Record<string, unknown>) => AnyInstance[]
    findAllByType: (t: unknown) => AnyInstance[]
    findAll: (p: (n: AnyInstance) => boolean) => AnyInstance[]
  }
  const openAll = (tlValue: Record<string, unknown>, tlScope?: unknown): RendererFace => {
    const renderer = renderPanel('high', tlValue, tlScope === undefined ? {} : { tlScope }, makeThumbDirectory())
    const trigger = rootOf(renderer).findAllByProps({ 'aria-haspopup': 'dialog' })[0]
    act(() => { (trigger?.props.onClick as () => void)() })
    for (let i = 0; i < 5; i += 1) {
      const toggle = rootOf(renderer).findAllByProps({ 'aria-expanded': false })
        .find(candidate => candidate.props['aria-label'] === undefined && typeof candidate.props.onClick === 'function')
      if (toggle === undefined) break
      act(() => { (toggle.props.onClick as () => void)() })
    }
    return renderer
  }
  /** Toggle the effort editor of model row `index` (DeepSeek=0, GLM=1, Kimi=2). */
  const openEffort = (renderer: RendererFace, index: number): void => {
    const chips = rootOf(renderer).findAllByProps({ 'aria-label': 'input.effort.title' })
      .filter(candidate => typeof candidate.props.onClick === 'function')
    expect(chips.length).toBe(3)
    act(() => { (chips[index]!.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
  }
  const sliderOf = (renderer: RendererFace): AnyInstance | undefined =>
    rootOf(renderer).findAllByType(EffortSlider)[0]
  const selectOf = (renderer: RendererFace): AnyInstance | undefined =>
    rootOf(renderer).findAllByProps({ 'data-model-thumb-select': '' })[0]
  const whalesOf = (renderer: RendererFace): AnyInstance[] =>
    rootOf(renderer).findAll(node => node.props?.['data-whale-state'] !== undefined)
  const choose = (renderer: RendererFace, value: string): void => {
    const select = selectOf(renderer)
    act(() => {
      (select?.props.onChange as (e: { currentTarget: { value: string } }) => void)({ currentTarget: { value } })
    })
  }

  it('展开编辑行出现滑块选择器：默认 auto 时 DeepSeek/GLM/Kimi 各自按家族匹配，选项为 auto+block+10 runner', async () => {
    const { scope } = makeThumbScope({ level: 'high' })
    const renderer = openAll({ level: 'high' }, scope)
    openEffort(renderer, 0)
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'deepseek' })
    const select = selectOf(renderer)
    expect(select?.props.value).toBe('auto')
    expect(select?.props.disabled).toBe(false)
    const options = rootOf(renderer).findAllByType('option')
    expect(options.map(option => option.props.value)).toEqual(['auto', 'block', ...RUNNER_IDS])

    openEffort(renderer, 1)
    expect(selectOf(renderer)?.props.value).toBe('auto')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'glm' })
    expect(whalesOf(renderer)).toHaveLength(0)
    expect(sliderOf(renderer)?.props.disabled).toBe(false)
    await flush()
    act(() => { (renderer as unknown as { unmount: () => void }).unmount() })

    const second = openAll({ level: 'high' }, makeThumbScope({ level: 'high' }).scope)
    openEffort(second, 2)
    expect(selectOf(second)?.props.value).toBe('auto')
    expect(sliderOf(second)?.props.thumb).toEqual({ kind: 'runner', id: 'kimi' })
    expect(whalesOf(second)).toHaveLength(0)
    act(() => { (second as unknown as { unmount: () => void }).unmount() })
  })

  it('选择只写该模型 key（整张 map 拷贝、其它覆盖保留），乐观生效；auto 删除该 key 回到自动匹配', async () => {
    const { scope, calls } = makeThumbScope({
      level: 'high',
      sliderThumb: 'auto',
      sliderThumbByModel: { 'deepseek-official/deepseek-v4': 'deepseek-winter', 'zhipu/glm-4.6': 'glm' },
    })
    const renderer = openAll({ level: 'high' }, scope)
    // GLM row: own override shows glm; switching to auto removes only the GLM key.
    openEffort(renderer, 1)
    expect(selectOf(renderer)?.props.value).toBe('glm')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'glm' })
    choose(renderer, 'auto')
    expect(calls[0]).toEqual({ field: 'sliderThumbByModel', value: { 'deepseek-official/deepseek-v4': 'deepseek-winter' } })
    expect(selectOf(renderer)?.props.value).toBe('auto')
    await flush()
    // Kimi row: no override yet → auto → pick kimi; the DeepSeek override must survive.
    openEffort(renderer, 2)
    expect(selectOf(renderer)?.props.value).toBe('auto')
    choose(renderer, 'kimi')
    expect(calls[1]).toEqual({ field: 'sliderThumbByModel', value: { 'deepseek-official/deepseek-v4': 'deepseek-winter', 'moonshot/kimi-k2': 'kimi' } })
    expect(calls[1]?.field).toBe('sliderThumbByModel')
    await flush()
    expect(selectOf(renderer)?.props.value).toBe('kimi')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'kimi' })
    // DeepSeek row keeps its own winter override (not touched by the other rows).
    openEffort(renderer, 0)
    expect(selectOf(renderer)?.props.value).toBe('deepseek-winter')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'deepseek-winter' })
    // Explicit block override is written as-is.
    choose(renderer, 'block')
    expect(calls[2]?.value).toEqual({
      'deepseek-official/deepseek-v4': 'block', 'moonshot/kimi-k2': 'kimi',
    })
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'block' })
    await flush()
    act(() => { (renderer as unknown as { unmount: () => void }).unmount() })
  })

  it('DeepSeek 行有两态按钮：默认原版选中；点冬装写 deepseek-winter 并即时切换，再点原版写回 deepseek；GLM/Kimi 行没有两态', async () => {
    const { scope, calls } = makeThumbScope({ level: 'high' })
    const renderer = openAll({ level: 'high' }, scope)
    openEffort(renderer, 0)
    let whales = whalesOf(renderer)
    expect(whales.map(w => w.props['data-whale-state'])).toEqual(['deepseek', 'deepseek-winter'])
    expect(whales.map(w => w.props['aria-pressed'])).toEqual([true, false])
    act(() => { (whales[1]?.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
    expect(calls[0]).toEqual({ field: 'sliderThumbByModel', value: { 'deepseek-official/deepseek-v4': 'deepseek-winter' } })
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'deepseek-winter' })
    expect(selectOf(renderer)?.props.value).toBe('deepseek-winter')
    expect(whalesOf(renderer).map(w => w.props['aria-pressed'])).toEqual([false, true])
    await flush()
    whales = whalesOf(renderer)
    expect(whales.map(w => w.props['aria-pressed'])).toEqual([false, true])
    act(() => { (whales[0]?.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
    expect(calls[1]).toEqual({ field: 'sliderThumbByModel', value: { 'deepseek-official/deepseek-v4': 'deepseek' } })
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'deepseek' })
    expect(whalesOf(renderer).map(w => w.props['aria-pressed'])).toEqual([true, false])
    await flush()
    openEffort(renderer, 1)
    expect(whalesOf(renderer)).toHaveLength(0)
    openEffort(renderer, 2)
    expect(whalesOf(renderer)).toHaveLength(0)
    act(() => { (renderer as unknown as { unmount: () => void }).unmount() })
  })

  it('全局滑块钉死时：无覆盖模型沿用全局，单模型 auto 覆盖回自动匹配', async () => {
    const { scope } = makeThumbScope({
      level: 'high',
      sliderThumb: 'block',
      sliderThumbByModel: { 'zhipu/glm-4.6': 'auto' },
    })
    const renderer = openAll({ level: 'high' }, scope)
    openEffort(renderer, 0)
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'block' })
    expect(selectOf(renderer)?.props.value).toBe('auto')
    expect(whalesOf(renderer).map(w => w.props['aria-pressed'])).toEqual([false, false])
    openEffort(renderer, 1)
    expect(selectOf(renderer)?.props.value).toBe('auto')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'glm' })
    openEffort(renderer, 2)
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'block' })
    act(() => { (renderer as unknown as { unmount: () => void }).unmount() })
  })

  it('只读 scope：选择器与两态按钮全部禁用，强行触发不写宿主', async () => {
    const { scope, calls, snap } = makeThumbScope({ level: 'high' })
    snap.writable = false
    const renderer = openAll({ level: 'high' }, scope)
    openEffort(renderer, 0)
    const select = selectOf(renderer)
    expect(select?.props.disabled).toBe(true)
    const whales = whalesOf(renderer)
    expect(whales.every(w => w.props.disabled === true)).toBe(true)
    choose(renderer, 'glm')
    act(() => { (whales[1]?.props.onClick as (e: { stopPropagation: () => void }) => void)({ stopPropagation: () => {} }) })
    await flush()
    expect(calls).toEqual([])
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'deepseek' })
    act(() => { (renderer as unknown as { unmount: () => void }).unmount() })
  })

  it('宿主拒绝写入：重试仍失败后回滚到快照值并弹出保存失败提示', async () => {
    const { scope, calls } = makeThumbScope({ level: 'high' }, () => false)
    const renderer = openAll({ level: 'high' }, scope)
    openEffort(renderer, 0)
    choose(renderer, 'glm')
    // Optimistic: the picker and the thumb flip immediately.
    expect(selectOf(renderer)?.props.value).toBe('glm')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'glm' })
    await act(async () => { await new Promise(resolve => { setTimeout(resolve, 450) }) })
    await flush()
    expect(calls.length).toBe(2)
    expect(calls.every(c => c.field === 'sliderThumbByModel')).toBe(true)
    expect(selectOf(renderer)?.props.value).toBe('auto')
    expect(sliderOf(renderer)?.props.thumb).toEqual({ kind: 'runner', id: 'deepseek' })
    expect(json(renderer)).toContain('saveFailed')
    expect(json(renderer)).toContain('"data-model-toast":1')
    act(() => { (renderer as unknown as { unmount: () => void }).unmount() })
  })
})
