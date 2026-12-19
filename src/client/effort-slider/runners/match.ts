/**
 * Model-family matching for the effort slider's `auto` runner thumb.
 *
 * Ported from HanaAyane/dsh-reasoning-effort@1.0.1 `src/client/runners.ts`
 * (MIT): a model id / display name is tokenized and each token is tested
 * against the nine family token tables; the provider id is the last-resort
 * fallback. Pure data + pure functions — no React, no DOM, no imports.
 */

/** Token patterns per family, tested token-by-token on lowercased text. */
export const modelTokens = {
  deepseek: /^deepseek\d*$|^深度求索/u,
  openai: /^(?:openai|chatgpt|gpt\d*|codex|o[134])$/u,
  claude: /^(?:anthropic|claude\d*)$/u,
  gemini: /^(?:gemini\d*|gemma\d*)$/u,
  grok: /^(?:grok\d*|xai)$/u,
  kimi: /^(?:kimi\d*|moonshot(?:ai)?)$/u,
  glm: /^(?:glm\d*|chatglm\d*|zhipu(?:ai)?)$|^智谱/u,
  qwen: /^(?:qwen\d*|qwq|tongyi)$|^(?:通义千问|千问)/u,
  minimax: /^(?:minimax|hailuo|abab\d*)$|^海螺/u,
} as const

export type RunnerFamily = keyof typeof modelTokens

const modelFamilies = Object.keys(modelTokens) as RunnerFamily[]

/** Provider-id → family fallback (already lowercased keys). */
export const providerFamilies = new Map<string, RunnerFamily>([
  ['deepseek', 'deepseek'],
  ['openai', 'openai'], ['openai-codex', 'openai'],
  ['anthropic', 'claude'], ['claude', 'claude'],
  ['gemini', 'gemini'], ['google-gemini', 'gemini'],
  ['grok', 'grok'], ['xai', 'grok'], ['x-ai', 'grok'], ['x.ai', 'grok'],
  ['kimi', 'kimi'], ['moonshot', 'kimi'], ['moonshotai', 'kimi'],
  ['glm', 'glm'], ['zhipu', 'glm'], ['zhipuai', 'glm'], ['zai', 'glm'], ['z.ai', 'glm'],
  ['qwen', 'qwen'], ['dashscope', 'qwen'],
  ['minimax', 'minimax'], ['minimax-cn', 'minimax'],
])

function modelFamily(value: string | undefined): RunnerFamily | undefined {
  const tokens = value?.toLowerCase().match(/[a-z0-9]+|\p{Script=Han}+/gu) ?? []
  for (const token of tokens) {
    const family = modelFamilies.find(id => modelTokens[id].test(token))
    if (family !== undefined) return family
  }
  return undefined
}

/**
 * Resolve a model family from the model id, its display name, then provider:
 * the id's final path segment first (gateway ids like `openai/gpt-5`), then
 * the whole id, then the display name, then the provider-id fallback map.
 */
export function matchModelFamily(
  modelId?: string,
  modelName?: string,
  provider?: string,
): RunnerFamily | undefined {
  return modelFamily(modelId?.split('/').at(-1))
    ?? modelFamily(modelId)
    ?? modelFamily(modelName)
    ?? providerFamilies.get(provider?.trim().toLowerCase() ?? '')
}

export default matchModelFamily
