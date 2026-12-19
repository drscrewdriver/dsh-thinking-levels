/**
 * Thumb resolution for the effort slider's third appearance axis.
 *
 * `auto` matches the model family (deepseek/openai/claude/gemini/grok/kimi/glm/
 * qwen/minimax) and falls back to the plain block thumb when nothing matches;
 * `block` forces that block thumb for every line; any of the ten runner ids
 * pins that runner explicitly (`deepseek-winter` is reachable this way only).
 */
import { RUNNER_IDS, type RunnerId, type SliderThumbId } from '../../slider-appearance.ts'
import { matchModelFamily } from './runners/match.ts'

/** A runner strip thumb chosen from the ten registered runners. */
export interface RunnerThumbSpec {
  kind: 'runner'
  id: RunnerId
}

/** The pure-geometry fallback thumb (rounded 28px square, no runner asset). */
export interface BlockThumbSpec {
  kind: 'block'
}

export type ThumbSpec = RunnerThumbSpec | BlockThumbSpec

/** The model line a thumb is resolved for. */
export interface ThumbModel {
  provider?: string
  modelId?: string
  modelName?: string
}

const isRunnerId = (value: string): value is RunnerId =>
  (RUNNER_IDS as readonly string[]).includes(value)

/** Resolve the configured `sliderThumb` value for one model line. */
export function resolveThumb(mode: SliderThumbId | string, model: ThumbModel): ThumbSpec {
  if (mode === 'block') return { kind: 'block' }
  if (isRunnerId(mode)) return { kind: 'runner', id: mode }
  // `auto` (and any unrecognised value) matches the model family; unknown → block.
  const family = matchModelFamily(model.modelId, model.modelName, model.provider)
  return family === undefined ? { kind: 'block' } : { kind: 'runner', id: family }
}
