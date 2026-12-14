/**
 * Contract pin for the subagent delegation-limits row in the takeover panel:
 *
 *   - visibility: no scope handle, an unavailable/loading snapshot, or a value
 *     without the two effective safe integers renders nothing;
 *   - state: each cell shows the effective stored value, including values
 *     outside the slider band; the band shows the clamped slider position and
 *     opening it never writes;
 *   - interaction: exactly one band expands at a time, a second click on the
 *     same cell collapses it, and ArrowUp/ArrowDown inside the band do not
 *     reach the panel's row walker;
 *   - writes: dragging updates the local draft with zero host writes; pointer
 *     release or a committing key release writes once with field/value; a
 *     gesture ending at the stored value writes nothing; pending disables;
 *   - failure: a refused or rejected write reports through reportFailure and
 *     the band returns to the authoritative snapshot value.
 */
import { describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import { SubagentLimitsRow } from '../src/client/subagent-limits-row.tsx'
import type { SubagentLimitsRowProps, SubagentLimitsSection } from '../src/client/subagent-limits-row.tsx'

const identity = (key: string): string => key

interface RendererFace {
  toJSON(): unknown
  root: unknown
}

interface InstanceFace {
  props: Record<string, unknown>
}

interface Snapshot {
  status: 'loading' | 'ready' | 'unavailable'
  value: SubagentLimitsSection | undefined
  revision: number | undefined
  writable: boolean
  base: unknown
  user: unknown
  mode: 'host' | 'memory'
}

function ready(value: unknown, writable = true): Snapshot {
  return {
    status: 'ready',
    value: value as SubagentLimitsSection,
    revision: 3,
    writable,
    base: value,
    user: {},
    mode: 'host',
  }
}

interface Harness {
  writes: Array<[string, unknown]>
  scope: Record<string, unknown>
  publish: (next: Snapshot) => void
  setImpl: (impl: (field: string, value: unknown) => Promise<boolean>) => void
}

function makeScope(initial: Snapshot, impl?: (field: string, value: unknown) => Promise<boolean>): Harness {
  let current = initial
  let writeImpl = impl ?? (() => Promise.resolve(true))
  const listeners = new Set<() => void>()
  const writes: Array<[string, unknown]> = []
  return {
    writes,
    scope: {
      getSnapshot: () => current,
      subscribe: (listener: () => void) => {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      },
      set: (field: string, value: unknown) => {
        writes.push([field, value])
        return writeImpl(field, value)
      },
      unset: () => Promise.resolve(true),
    },
    publish: (next: Snapshot) => {
      current = next
      for (const listener of [...listeners]) listener()
    },
    setImpl: (next) => { writeImpl = next },
  }
}

function render(overrides: Partial<SubagentLimitsRowProps> = {}): {
  renderer: RendererFace
  json: () => string
  harness?: Harness
} {
  const props: SubagentLimitsRowProps = { t: identity, ...overrides }
  let renderer: RendererFace | undefined
  act(() => {
    renderer = create(createElement(SubagentLimitsRow as never, props as never)) as unknown as RendererFace
  })
  if (renderer === undefined) throw new Error('renderer not captured')
  const captured = renderer
  return {
    renderer: captured,
    json: () => JSON.stringify(captured.toJSON()),
    ...(overrides.scope === undefined ? {} : { harness: undefined }),
  }
}

const find = (renderer: RendererFace, props: Record<string, unknown>): InstanceFace =>
  (renderer.root as { findByProps: (match: Record<string, unknown>) => InstanceFace }).findByProps(props)

const click = (node: InstanceFace): void => { act(() => { (node.props.onClick as () => void)() }) }

const input = (node: InstanceFace, value: number): void => {
  act(() => {
    (node.props.onInput as (event: { currentTarget: { value: string } }) => void)({ currentTarget: { value: String(value) } })
  })
}

const pointerUp = (node: InstanceFace): void => {
  act(() => { (node.props.onPointerUp as () => void)() })
}

const keyUp = (node: InstanceFace, key: string): void => {
  act(() => { (node.props.onKeyUp as (event: { key: string }) => void)({ key }) })
}

const flush = async (): Promise<void> => {
  await act(async () => {
    for (let i = 0; i < 6; i += 1) await Promise.resolve()
  })
}

describe('SubagentLimitsRow visibility gate', () => {
  it('renders nothing when the host provides no subagent scope handle', () => {
    const { json } = render()
    expect(json()).toBe('null')
  })

  it('renders nothing while the subagent namespace is unavailable', () => {
    const h = makeScope({
      status: 'unavailable', value: undefined, revision: undefined,
      writable: false, base: undefined, user: undefined, mode: 'host',
    })
    const { json } = render({ scope: h.scope as never })
    expect(json()).toBe('null')
  })

  it('renders nothing when the effective integers are missing', () => {
    const h = makeScope(ready({ maxDepth: 2 }))
    const { json } = render({ scope: h.scope as never })
    expect(json()).toBe('null')
  })

  it('renders both cells with the effective values once ready', () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const { renderer, json } = render({ scope: h.scope as never })
    expect(json()).toContain('subagentMaxDepth')
    expect(json()).toContain('subagentMaxActive')
    expect(json()).toContain('"data-limit-value":"2"')
    expect(json()).toContain('"data-limit-value":"4"')
    expect(find(renderer, { 'data-limit-field': 'maxDepth' }).props['aria-expanded']).toBe(false)
  })
})

describe('SubagentLimitsRow bands and ranges', () => {
  it('expands one band at a time and collapses on a second click', () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const { renderer, json } = render({ scope: h.scope as never })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    expect(json()).toContain('"data-limit-band":"maxDepth"')
    expect(find(renderer, { 'data-limit-slider': 'maxDepth' }).props).toMatchObject({ min: 0, max: 5, value: 2 })
    click(find(renderer, { 'data-limit-field': 'maxActiveSubagents' }))
    expect(json()).not.toContain('"data-limit-band":"maxDepth"')
    expect(json()).toContain('"data-limit-band":"maxActiveSubagents"')
    expect(find(renderer, { 'data-limit-slider': 'maxActiveSubagents' }).props).toMatchObject({ min: 1, max: 16, value: 4 })
    click(find(renderer, { 'data-limit-field': 'maxActiveSubagents' }))
    expect(json()).not.toContain('data-limit-band')
  })

  it('shows an out-of-band stored value as-is and clamps only the slider, with no write on open', () => {
    const h = makeScope(ready({ maxDepth: 9, maxActiveSubagents: 40 }))
    const { renderer, json } = render({ scope: h.scope as never })
    expect(json()).toContain('"data-limit-value":"9"')
    expect(json()).toContain('"data-limit-value":"40"')
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    expect(find(renderer, { 'data-limit-slider': 'maxDepth' }).props['value']).toBe(5)
    click(find(renderer, { 'data-limit-field': 'maxActiveSubagents' }))
    expect(find(renderer, { 'data-limit-slider': 'maxActiveSubagents' }).props['value']).toBe(16)
    expect(h.writes).toEqual([])
  })

  it('stops ArrowUp and ArrowDown propagation from the band but leaves Left/Right alone', () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const { renderer } = render({ scope: h.scope as never })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    const band = find(renderer, { 'data-limit-band': 'maxDepth' })
    const onKeyDown = band.props.onKeyDown as (event: { key: string; stopPropagation: () => void }) => void
    for (const key of ['ArrowUp', 'ArrowDown']) {
      const stop = vi.fn()
      act(() => { onKeyDown({ key, stopPropagation: stop }) })
      expect(stop).toHaveBeenCalledTimes(1)
    }
    for (const key of ['ArrowLeft', 'ArrowRight', 'Escape']) {
      const stop = vi.fn()
      act(() => { onKeyDown({ key, stopPropagation: stop }) })
      expect(stop).not.toHaveBeenCalled()
    }
  })
})

describe('SubagentLimitsRow writes', () => {
  it('writes nothing while dragging and writes once with the released value', async () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const { renderer } = render({ scope: h.scope as never })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    const slider = find(renderer, { 'data-limit-slider': 'maxDepth' })
    input(slider, 3)
    input(slider, 4)
    expect(h.writes).toEqual([])
    pointerUp(find(renderer, { 'data-limit-slider': 'maxDepth' }))
    await flush()
    expect(h.writes).toEqual([['maxDepth', 4]])
  })

  it('commits on key release for a range key only', async () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const { renderer } = render({ scope: h.scope as never })
    click(find(renderer, { 'data-limit-field': 'maxActiveSubagents' }))
    input(find(renderer, { 'data-limit-slider': 'maxActiveSubagents' }), 9)
    keyUp(find(renderer, { 'data-limit-slider': 'maxActiveSubagents' }), 'Enter')
    expect(h.writes).toEqual([])
    keyUp(find(renderer, { 'data-limit-slider': 'maxActiveSubagents' }), 'ArrowRight')
    await flush()
    expect(h.writes).toEqual([['maxActiveSubagents', 9]])
  })

  it('writes nothing when the gesture ends at the stored value', async () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const { renderer } = render({ scope: h.scope as never })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    input(find(renderer, { 'data-limit-slider': 'maxDepth' }), 3)
    input(find(renderer, { 'data-limit-slider': 'maxDepth' }), 2)
    pointerUp(find(renderer, { 'data-limit-slider': 'maxDepth' }))
    await flush()
    expect(h.writes).toEqual([])
  })

  it('disables the cells and slider while a write is pending', async () => {
    let settle: ((accepted: boolean) => void) | undefined
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }), () =>
      new Promise<boolean>((resolve) => { settle = resolve }))
    const { renderer } = render({ scope: h.scope as never })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    input(find(renderer, { 'data-limit-slider': 'maxDepth' }), 4)
    pointerUp(find(renderer, { 'data-limit-slider': 'maxDepth' }))
    expect(find(renderer, { 'data-limit-field': 'maxDepth' }).props['disabled']).toBe(true)
    expect(find(renderer, { 'data-limit-slider': 'maxDepth' }).props['disabled']).toBe(true)
    act(() => { settle?.(true) })
    await flush()
    expect(find(renderer, { 'data-limit-field': 'maxDepth' }).props['disabled']).toBe(false)
  })

  it('disables the row when the namespace is read-only or the composer is locked', () => {
    const readOnly = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }, false))
    const r1 = render({ scope: readOnly.scope as never })
    expect(find(r1.renderer, { 'data-limit-field': 'maxDepth' }).props['disabled']).toBe(true)
    const writable = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }))
    const r2 = render({ scope: writable.scope as never, locked: true })
    expect(find(r2.renderer, { 'data-limit-field': 'maxDepth' }).props['disabled']).toBe(true)
  })
})

describe('SubagentLimitsRow failure path', () => {
  it('reports a refused write and rolls the band back to the stored value', async () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }), () => Promise.resolve(false))
    const reportFailure = vi.fn()
    const { renderer } = render({ scope: h.scope as never, reportFailure })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    input(find(renderer, { 'data-limit-slider': 'maxDepth' }), 4)
    expect(find(renderer, { 'data-limit-readout': 'maxDepth' }).props['children']).toBe('4')
    pointerUp(find(renderer, { 'data-limit-slider': 'maxDepth' }))
    await flush()
    expect(h.writes).toEqual([['maxDepth', 4]])
    expect(reportFailure).toHaveBeenCalledWith('saveFailed')
    expect(find(renderer, { 'data-limit-readout': 'maxDepth' }).props['children']).toBe('2')
    expect(find(renderer, { 'data-limit-slider': 'maxDepth' }).props['value']).toBe(2)
  })

  it('reports a rejected write and follows the next authoritative snapshot', async () => {
    const h = makeScope(ready({ maxDepth: 2, maxActiveSubagents: 4 }), () => Promise.reject(new Error('denied')))
    const reportFailure = vi.fn()
    const { renderer } = render({ scope: h.scope as never, reportFailure })
    click(find(renderer, { 'data-limit-field': 'maxDepth' }))
    input(find(renderer, { 'data-limit-slider': 'maxDepth' }), 5)
    pointerUp(find(renderer, { 'data-limit-slider': 'maxDepth' }))
    await flush()
    expect(reportFailure).toHaveBeenCalledWith('saveFailed')
    expect(find(renderer, { 'data-limit-readout': 'maxDepth' }).props['children']).toBe('2')
    act(() => { h.publish(ready({ maxDepth: 5, maxActiveSubagents: 4 })) })
    expect(find(renderer, { 'data-limit-readout': 'maxDepth' }).props['children']).toBe('5')
  })
})
