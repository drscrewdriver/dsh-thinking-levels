/**
 * Contract pin for the agent-team row in the takeover model panel.
 *
 * The row is the plugin's re-draw of the official `ui-agent-team` summary row
 * (the plugin cannot value-import the harness client packages), so what is
 * locked here is behavioural equivalence with that row, plus the capability gate
 * that keeps older harness lines from breaking:
 *
 *   - visibility: root sessions only (addressed sub-session and
 *     `origin === 'subagent'` listed sessions render nothing);
 *   - capability: no `agentTeam` projection (host < 0.2.2-alpha.2, or the
 *     `agent-team` row not loaded/disabled) hides the row; `{enabled:false}`
 *     still renders;
 *   - change: `setEnabled(sessionId, enabled)` carries the exact arguments and
 *     the state comes back from the projection only (no optimistic flip);
 *   - close protection: `modelSelection.lastUsed` non-null routes the switch
 *     through the inline confirmation; absent lastUsed switches directly;
 *   - failure: the host message renders inline and the switch stays clickable.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { TeamModeRow } from '../src/client/team-mode-row.tsx'
import type { TeamModeRowProps } from '../src/client/team-mode-row.tsx'

const identity = (key: string): string => key

interface RendererFace {
  toJSON(): unknown
  root: unknown
}

interface InstanceFace {
  props: Record<string, unknown>
}

/** Render one row; returns the renderer plus the recorded host calls. */
function render(overrides: Partial<TeamModeRowProps> = {}): {
  renderer: RendererFace
  calls: Array<[string, boolean]>
  json: () => string
} {
  const calls: Array<[string, boolean]> = []
  const props: TeamModeRowProps = {
    sessionId: 's1',
    t: identity,
    team: {
      setEnabled: (sessionId: string, enabled: boolean) => {
        calls.push([sessionId, enabled])
        return Promise.resolve(null)
      },
    },
    useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined),
    useSession: () => false,
    useSessions: () => false,
    ...overrides,
  }
  let renderer: RendererFace | undefined
  act(() => { renderer = create(createElement(TeamModeRow as never, props as never)) as unknown as RendererFace })
  if (renderer === undefined) throw new Error('renderer not captured')
  const captured = renderer
  return { renderer: captured, calls, json: () => JSON.stringify(captured.toJSON()) }
}

const find = (renderer: RendererFace, props: Record<string, unknown>): InstanceFace =>
  (renderer.root as { findByProps: (match: Record<string, unknown>) => InstanceFace }).findByProps(props)

const click = (node: InstanceFace): void => { act(() => { (node.props.onClick as () => void)() }) }

/** One microtask flush for the promise-tailed `commit`. */
const flush = async (): Promise<void> => { await act(async () => { await Promise.resolve(); await Promise.resolve() }) }

describe('TeamModeRow visibility gate', () => {
  it('hides on an addressed sub-session', () => {
    const { json } = render({ useSession: () => true })
    expect(json()).toBe('null')
  })

  it('hides on a session listed with origin subagent', () => {
    const { json } = render({
      useSessions: (select: (state: { byId?: Record<string, { origin?: string }> }) => unknown) =>
        select({ byId: { s1: { origin: 'subagent' } } }),
    })
    expect(json()).toBe('null')
  })

  it('hides when the host carries none of the three session hooks', () => {
    const { json } = render({
      useProjection: undefined,
      useSession: undefined,
      useSessions: undefined,
    })
    expect(json()).toBe('null')
  })

  it('hides when the projection channel exists but agentTeam is absent', () => {
    const { json } = render({ useProjection: (key: string) => (key === 'agentTeam' ? undefined : undefined) })
    expect(json()).toBe('null')
  })

  it('hides when no team face was wired at all', () => {
    const { json } = render({ team: undefined })
    expect(json()).toBe('null')
  })

  it('renders an off projection instead of hiding it', () => {
    const { json } = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: false } : undefined) })
    expect(json()).toContain('panel.team.label')
    expect(json()).toContain('panel.team.description')
  })
})

describe('TeamModeRow state and copy', () => {
  it('reports the on state through aria-checked and the switch title', () => {
    const { renderer } = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined) })
    const control = find(renderer, { role: 'switch' })
    expect(control.props['aria-checked']).toBe(true)
    expect(control.props.title).toBe('panel.team.on')
  })

  it('reports the off state through aria-checked and the switch title', () => {
    const { renderer } = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: false } : undefined) })
    const control = find(renderer, { role: 'switch' })
    expect(control.props['aria-checked']).toBe(false)
    expect(control.props.title).toBe('panel.team.off')
  })

  it('accepts the { value } wrapper a patched host may hand back', () => {
    const { renderer } = render({ useProjection: (key: string) => (key === 'agentTeam' ? { value: { enabled: true } } : undefined) })
    expect(find(renderer, { role: 'switch' }).props['aria-checked']).toBe(true)
  })

  it('disables the switch while the composer is locked', () => {
    const { renderer } = render({ locked: true })
    expect(find(renderer, { role: 'switch' }).props.disabled).toBe(true)
  })
})

describe('TeamModeRow legibility', () => {
  it('spells the state out next to the track', () => {
    const on = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined) })
    const off = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: false } : undefined) })
    expect((find(on.renderer, { 'data-team-state': 'on' }).props.children as string)).toBe('panel.team.on')
    expect((find(off.renderer, { 'data-team-state': 'off' }).props.children as string)).toBe('panel.team.off')
  })

  it('marks the track itself on and off', () => {
    const on = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined) })
    const off = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: false } : undefined) })
    expect(find(on.renderer, { role: 'switch' }).props['data-team-switch']).toBe('on')
    expect(find(off.renderer, { role: 'switch' }).props['data-team-switch']).toBe('off')
  })

  it('dims the track when the composer is locked', () => {
    const { renderer } = render({ locked: true })
    const style = find(renderer, { role: 'switch' }).props.style as { opacity?: number }
    expect(style.opacity).toBe(0.45)
  })
})

describe('TeamModeRow writes', () => {
  it('switches on with the session id and true', async () => {
    const { renderer, calls, json } = render({
      useProjection: (key: string) => (key === 'agentTeam' ? { enabled: false } : undefined),
    })
    click(find(renderer, { role: 'switch' }))
    await flush()
    expect(calls).toEqual([['s1', true]])
    // No optimistic flip: the projection still says off.
    expect(json()).toContain('panel.team.off')
  })

  it('switches off directly when the team was never used', async () => {
    const { renderer, calls, json } = render({
      useProjection: (key: string) => (key === 'agentTeam'
        ? { enabled: true }
        : key === 'modelSelection' ? { lastUsed: null } : undefined),
    })
    click(find(renderer, { role: 'switch' }))
    await flush()
    expect(calls).toEqual([['s1', false]])
    expect(json()).not.toContain('panel.team.disable')
  })

  it('switches off directly when the modelSelection projection is absent', async () => {
    const { renderer, calls } = render({ useProjection: (key: string) => (key === 'agentTeam' ? { enabled: true } : undefined) })
    click(find(renderer, { role: 'switch' }))
    await flush()
    expect(calls).toEqual([['s1', false]])
  })

  it('asks first when a model was used, and cancel writes nothing', async () => {
    const { renderer, calls, json } = render({
      useProjection: (key: string) => (key === 'agentTeam'
        ? { enabled: true }
        : key === 'modelSelection' ? { lastUsed: { provider: 'p', model: 'm' } } : undefined),
    })
    click(find(renderer, { role: 'switch' }))
    expect(json()).toContain('panel.team.disable')
    expect(json()).toContain('panel.team.disableWarning')
    expect(calls).toEqual([])
    const cancel = find(renderer, { children: 'panel.team.cancel' })
    click(cancel)
    expect(json()).not.toContain('panel.team.disable')
    expect(json()).not.toContain('panel.team.disableWarning')
    expect(calls).toEqual([])
  })

  it('confirms the close with false after the confirmation', async () => {
    const { renderer, calls } = render({
      useProjection: (key: string) => (key === 'agentTeam'
        ? { enabled: true }
        : key === 'modelSelection' ? { lastUsed: { provider: 'p', model: 'm' } } : undefined),
    })
    click(find(renderer, { role: 'switch' }))
    click(find(renderer, { children: 'panel.team.confirmDisable' }))
    await flush()
    expect(calls).toEqual([['s1', false]])
  })
})

describe('TeamModeRow failure path', () => {
  it('shows the host message inline and stays clickable for a retry', async () => {
    let attempt = 0
    const { renderer, calls, json } = render({
      useProjection: (key: string) => (key === 'agentTeam' ? { enabled: false } : undefined),
      team: {
        setEnabled: (sessionId: string, enabled: boolean) => {
          calls.push([sessionId, enabled])
          attempt += 1
          return Promise.resolve(attempt === 1 ? 'boom from the host' : null)
        },
      },
    })
    click(find(renderer, { role: 'switch' }))
    await flush()
    expect(json()).toContain('panel.team.failed')
    expect(json()).toContain('boom from the host')
    const control = find(renderer, { role: 'switch' })
    expect(control.props.disabled).toBe(false)
    click(control)
    await flush()
    expect(calls).toEqual([['s1', true], ['s1', true]])
    expect(json()).not.toContain('boom from the host')
  })
})