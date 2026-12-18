/**
 * The sampling block added to the model-capabilities card: it is the UI half
 * of the transport's `llm-openai-completions.sampling` table.
 *
 * The properties that must hold (each fails when the behaviour is reverted):
 *
 * 1. `0` survives — `temperature: 0` / `topK: 0` are legal, an empty box
 *    means "do not send". A truthiness test anywhere would silently turn
 *    greedy decoding back into the broken default path this feature exists to
 *    escape.
 * 2. The exact `provider/model` key wins over the provider-wide fallback
 *    (display parity with the transport's own resolution).
 * 3. Clearing the last knob DELETES the row instead of writing `{}` — an empty
 *    row would shadow the provider-wide entry the transport would otherwise
 *    inherit.
 * 4. The block is disabled with the reason when the route is not taken over,
 *    because sampling is injected only inside the transport's dispatch.
 */
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { act, create } from 'react-test-renderer'
import {
  SamplingSection,
  parseSamplingValue,
  resolveSamplingEntry,
  samplingOf,
  type SamplingEntry,
} from '../src/client/sampling-ui.tsx'

;(globalThis as { document?: unknown }).document = {
  addEventListener: () => {},
  removeEventListener: () => {},
  documentElement: { lang: 'en' },
}

const identity = (key: string): string => key

/** The subset of the react-test-renderer instance surface this spec walks. */
interface InstanceFace {
  type: string
  props: Record<string, unknown>
  children: (InstanceFace | string)[]
  findAll(match: (node: InstanceFace) => boolean): InstanceFace[]
}

interface RendererFace {
  root: InstanceFace
  toJSON(): unknown
}

interface Rendered {
  renderer: RendererFace
  commits: (SamplingEntry | undefined)[]
}

/** Render the block, recording every commit. */
function renderBlock(options: {
  entry?: SamplingEntry
  inherited?: SamplingEntry
  active?: boolean
  readonly?: boolean
} = {}): Rendered {
  const commits: (SamplingEntry | undefined)[] = []
  const element = createElement(SamplingSection as never, {
    providerId: 'local-35',
    modelId: 'Qwen4-35B-A3B',
    entry: options.entry,
    inherited: options.inherited,
    active: options.active ?? true,
    readonly: options.readonly ?? false,
    t: identity,
    onCommit: (next: SamplingEntry | undefined) => { commits.push(next) },
  } as never)
  let renderer: RendererFace | undefined
  act(() => { renderer = create(element) as unknown as RendererFace })
  if (renderer === undefined) throw new Error('renderer not captured')
  return { renderer, commits }
}

/** Every text input, in display order (temperature / topP / topK / minP / repetitionPenalty / presencePenalty). */
function textInputs(renderer: RendererFace): InstanceFace[] {
  return renderer.root.findAll(node => node.type === 'input' && node.props['type'] === 'text')
}

/** Type into one input and fire its blur (the commit trigger). */
function typeInto(input: InstanceFace, value: string): void {
  act(() => {
    ;(input.props['onChange'] as (event: { currentTarget: { value: string } }) => void)({
      currentTarget: { value },
    })
  })
  act(() => { (input.props['onBlur'] as () => void)() })
}

/** Click the button whose label is one locale key. */
function clickButton(renderer: RendererFace, key: string): void {
  const button = renderer.root.findAll(node =>
    node.type === 'button' && node.children.some(child => child === key))[0]
  if (button === undefined) throw new Error(`no button labelled ${key}`)
  act(() => { (button.props['onClick'] as () => void)() })
}

describe('parseSamplingValue', () => {
  it('keeps temperature 0 as a real value', () => {
    expect(parseSamplingValue('temperature', '0')).toEqual({ ok: true, value: 0 })
  })

  it('keeps topK 0 and minP 0', () => {
    expect(parseSamplingValue('topK', '0')).toEqual({ ok: true, value: 0 })
    expect(parseSamplingValue('minP', '0')).toEqual({ ok: true, value: 0 })
  })

  it('treats an empty box as "unset", not as 0', () => {
    expect(parseSamplingValue('temperature', '   ')).toEqual({ ok: true, value: undefined })
  })

  it('rejects out-of-range and non-numeric input', () => {
    expect(parseSamplingValue('temperature', '2.1').ok).toBe(false)
    expect(parseSamplingValue('topP', '1.5').ok).toBe(false)
    expect(parseSamplingValue('topK', '-1').ok).toBe(false)
    expect(parseSamplingValue('temperature', 'warm').ok).toBe(false)
  })

  it('rejects a fractional topK (an integer knob)', () => {
    expect(parseSamplingValue('topK', '2.5').ok).toBe(false)
    expect(parseSamplingValue('topK', '20')).toEqual({ ok: true, value: 20 })
  })

  it('accepts the repeat-penalty values 1.05 / 0.3 and the neutral 1.0 / 0.0', () => {
    expect(parseSamplingValue('repetitionPenalty', '1.05')).toEqual({ ok: true, value: 1.05 })
    expect(parseSamplingValue('presencePenalty', '0.3')).toEqual({ ok: true, value: 0.3 })
    expect(parseSamplingValue('repetitionPenalty', '1.0')).toEqual({ ok: true, value: 1 })
    expect(parseSamplingValue('presencePenalty', '0.0')).toEqual({ ok: true, value: 0 })
  })

  it('rejects repeat-penalty values outside the transport schema bounds', () => {
    expect(parseSamplingValue('repetitionPenalty', '0.95').ok).toBe(false)
    expect(parseSamplingValue('repetitionPenalty', '2.5').ok).toBe(false)
    expect(parseSamplingValue('presencePenalty', '-0.1').ok).toBe(false)
    expect(parseSamplingValue('presencePenalty', '2.5').ok).toBe(false)
  })
})

describe('samplingOf', () => {
  it('reads a hand-edited table and drops non-numeric knobs', () => {
    const table = samplingOf({
      sampling: {
        'local-35/Qwen4-35B-A3B': {
          temperature: 0,
          topK: 20,
          minP: null,
          repetitionPenalty: 1.05,
          presencePenalty: 0.3,
          bogus: 3,
        },
        'local-35': { temperature: 0.7 },
        broken: 'nope',
        empty: {},
      },
    })
    expect(table['local-35/Qwen4-35B-A3B']).toEqual({
      temperature: 0,
      topK: 20,
      repetitionPenalty: 1.05,
      presencePenalty: 0.3,
    })
    expect(table['local-35']).toEqual({ temperature: 0.7 })
    expect(table['broken']).toBeUndefined()
    expect(table['empty']).toBeUndefined()
  })

  it('keeps both repeat-penalty keys when another knob is edited', () => {
    const table = samplingOf({
      sampling: { 'local-35': { temperature: 0.05, repetitionPenalty: 1.05, presencePenalty: 0.3 } },
    })
    expect(table['local-35']).toEqual({ temperature: 0.05, repetitionPenalty: 1.05, presencePenalty: 0.3 })
  })

  it('returns an empty table for an absent or malformed section', () => {
    expect(samplingOf({})).toEqual({})
    expect(samplingOf({ sampling: null })).toEqual({})
    expect(samplingOf({ sampling: [1, 2] })).toEqual({})
  })
})

describe('resolveSamplingEntry', () => {
  const table = {
    'local-35/Qwen4-35B-A3B': { temperature: 0 },
    'local-35': { temperature: 0.7, minP: 0.05 },
  }

  it('prefers the exact provider/model key', () => {
    expect(resolveSamplingEntry(table, 'local-35', 'Qwen4-35B-A3B')).toEqual({
      entry: { temperature: 0 },
      inherited: { temperature: 0.7, minP: 0.05 },
    })
  })

  it('reports only the inherited fallback when the line has no entry', () => {
    expect(resolveSamplingEntry(table, 'local-35', 'Qwen3.6-35B-A3B')).toEqual({
      inherited: { temperature: 0.7, minP: 0.05 },
    })
  })

  it('reports nothing for an unconfigured route', () => {
    expect(resolveSamplingEntry(table, 'mimo', 'mimo-v2.6-flash')).toEqual({})
  })
})

describe('SamplingSection rendering', () => {
  it('renders one box per knob and shows committed values', () => {
    const { renderer } = renderBlock({
      entry: { temperature: 0, topK: 20, repetitionPenalty: 1.05, presencePenalty: 0.3 },
    })
    const inputs = textInputs(renderer)
    expect(inputs).toHaveLength(6)
    expect(inputs[0].props['value']).toBe('0')
    expect(inputs[2].props['value']).toBe('20')
    expect(inputs[1].props['value']).toBe('')
    expect(inputs[4].props['value']).toBe('1.05')
    expect(inputs[5].props['value']).toBe('0.3')
  })

  it('writes 1.05 / 0.3 into the two repeat-penalty boxes', () => {
    const rep = renderBlock({ entry: { temperature: 0.05, minP: 0.05 } })
    typeInto(textInputs(rep.renderer)[4], '1.05')
    expect(rep.commits).toEqual([
      { temperature: 0.05, minP: 0.05, repetitionPenalty: 1.05 },
    ])

    const pres = renderBlock({ entry: { temperature: 0.05, minP: 0.05, repetitionPenalty: 1.05 } })
    typeInto(textInputs(pres.renderer)[5], '0.3')
    expect(pres.commits).toEqual([
      { temperature: 0.05, minP: 0.05, repetitionPenalty: 1.05, presencePenalty: 0.3 },
    ])
  })

  it('keeps the neutral values 1.0 / 0.0 as real committed values', () => {
    const rep = renderBlock()
    typeInto(textInputs(rep.renderer)[4], '1.0')
    expect(rep.commits).toEqual([{ repetitionPenalty: 1 }])

    const pres = renderBlock({ entry: { repetitionPenalty: 1 } })
    typeInto(textInputs(pres.renderer)[5], '0.0')
    expect(pres.commits).toEqual([{ repetitionPenalty: 1, presencePenalty: 0 }])
  })

  it('rejects 0.95 / -0.1 / 2.5 for the repeat penalties and commits nothing', () => {
    for (const [index, value] of [[4, '0.95'], [5, '-0.1'], [4, '2.5'], [5, '2.5']] as const) {
      const { renderer, commits } = renderBlock({ entry: { temperature: 0.05 } })
      typeInto(textInputs(renderer)[index], value)
      expect(commits).toEqual([])
      expect(JSON.stringify(renderer.toJSON())).toContain('card.sampling.invalid')
    }
  })

  it('clears one repeat-penalty key without dropping the other or the rest of the row', () => {
    const { renderer, commits } = renderBlock({
      entry: { temperature: 0.05, repetitionPenalty: 1.05, presencePenalty: 0.3 },
    })
    typeInto(textInputs(renderer)[5], '')
    expect(commits).toEqual([{ temperature: 0.05, repetitionPenalty: 1.05 }])
  })

  it('commits temperature 0 (not an empty value)', () => {
    const { renderer, commits } = renderBlock()
    typeInto(textInputs(renderer)[0], '0')
    expect(commits).toEqual([{ temperature: 0 }])
  })

  it('merges a second knob into the same entry', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0 } })
    typeInto(textInputs(renderer)[2], '20')
    expect(commits).toEqual([{ temperature: 0, topK: 20 }])
  })

  it('deletes the row when the last knob is cleared', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0 } })
    typeInto(textInputs(renderer)[0], '')
    expect(commits).toEqual([undefined])
  })

  it('does not commit an out-of-range value and shows the error', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0.7 } })
    typeInto(textInputs(renderer)[0], '9')
    expect(commits).toEqual([])
    expect(JSON.stringify(renderer.toJSON())).toContain('card.sampling.invalid')
  })

  it('clears the whole row through the clear button', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0, topK: 20 } })
    clickButton(renderer, 'card.sampling.clear')
    expect(commits).toEqual([undefined])
  })

  it('applies the greedy preset verbatim (temperature 0 only)', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0.7, minP: 0.05 } })
    clickButton(renderer, 'card.sampling.presetGreedy')
    expect(commits).toEqual([{ temperature: 0 }])
  })

  it('preserves configured repeat penalties when applying either preset', () => {
    const entry = { temperature: 0.7, minP: 0.05, repetitionPenalty: 1.05, presencePenalty: 0.3 }
    const greedy = renderBlock({ entry })
    clickButton(greedy.renderer, 'card.sampling.presetGreedy')
    expect(greedy.commits).toEqual([
      { temperature: 0, repetitionPenalty: 1.05, presencePenalty: 0.3 },
    ])

    const keep = renderBlock({ entry })
    clickButton(keep.renderer, 'card.sampling.presetMinP')
    expect(keep.commits).toEqual([
      { temperature: 0.7, minP: 0.05, repetitionPenalty: 1.05, presencePenalty: 0.3 },
    ])
  })

  it('applies a preset without inventing penalties when none are configured', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0.7, minP: 0.05 } })
    clickButton(renderer, 'card.sampling.presetGreedy')
    expect(commits).toEqual([{ temperature: 0 }])
  })

  it('shows the inherited fallback as the placeholder and says so', () => {
    const { renderer } = renderBlock({ inherited: { temperature: 0.7 } })
    expect(textInputs(renderer)[0].props['placeholder']).toBe('0.7')
    expect(JSON.stringify(renderer.toJSON())).toContain('card.sampling.inherited')
  })

  it('disables every control and explains why when the route is not taken over', () => {
    const { renderer, commits } = renderBlock({ entry: { temperature: 0 }, active: false })
    for (const input of textInputs(renderer)) expect(input.props['disabled']).toBe(true)
    typeInto(textInputs(renderer)[0], '0.5')
    expect(commits).toEqual([])
    expect(JSON.stringify(renderer.toJSON())).toContain('card.sampling.inactive')
  })

  it('disables every control in readonly mode', () => {
    const { renderer } = renderBlock({ entry: { temperature: 0 }, readonly: true })
    for (const input of textInputs(renderer)) expect(input.props['disabled']).toBe(true)
  })
})
