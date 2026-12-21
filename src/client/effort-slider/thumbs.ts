/**
 * Thumb resolution for the effort slider's third appearance axis.
 *
 * `auto` matches the model family (deepseek/openai/claude/gemini/grok/kimi/glm/
 * qwen/minimax) and falls back to the plain block thumb when nothing matches;
 * `block` forces that block thumb for every line; any of the ten runner ids
 * pins that runner explicitly (`deepseek-winter` is reachable this way or via
 * the DeepSeek two-state switch).
 *
 * Per-model overrides (`sliderThumbByModel`, keyed `provider/model`) win over
 * the global `sliderThumb`; a model without an override — or explicitly set to
 * `auto` — keeps the global default, which itself defaults to family matching.
 */
import { RUNNER_IDS, thumbOverrideKey, type RunnerId, type SliderThumbId, type SliderThumbOverrideMap } from '../../slider-appearance.ts'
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

/** True when the model line belongs to the DeepSeek family (two whale states offered). */
export function isDeepseekModel(model: ThumbModel): boolean {
  return matchModelFamily(model.modelId, model.modelName, model.provider) === 'deepseek'
}

/** Resolve the effective thumb for one model line: override → global mode → family match. */
export function resolveThumb(
  mode: SliderThumbId | string,
  model: ThumbModel,
  overrides?: SliderThumbOverrideMap,
): ThumbSpec {
  const key = overrides !== undefined && model.provider && model.modelId
    ? thumbOverrideKey(model.provider, model.modelId)
    : undefined
  const effective = (key !== undefined ? overrides?.[key] : undefined) ?? mode
  if (effective === 'block') return { kind: 'block' }
  if (isRunnerId(effective)) return { kind: 'runner', id: effective }
  // `auto` (and any unrecognised value) matches the model family; unknown → block.
  const family = matchModelFamily(model.modelId, model.modelName, model.provider)
  return family === undefined ? { kind: 'block' } : { kind: 'runner', id: family }
}
