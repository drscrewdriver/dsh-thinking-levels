/**
 * Family matching for the `auto` runner thumb (RS-3 task_15).
 * Table-driven: model ids/display names resolve through the family token
 * tables first, provider ids through the fallback map, unknown → undefined.
 */
import { describe, expect, it } from 'vitest'
import { matchModelFamily, modelTokens, providerFamilies } from '../src/client/effort-slider/runners/match.ts'

describe('runners/match: 家族令牌表', () => {
  it('九个家族齐备且每个都有令牌正则', () => {
    expect(Object.keys(modelTokens)).toEqual([
      'deepseek', 'openai', 'claude', 'gemini', 'grok', 'kimi', 'glm', 'qwen', 'minimax',
    ])
    for (const pattern of Object.values(modelTokens)) expect(pattern).toBeInstanceOf(RegExp)
  })
})

describe('runners/match: matchModelFamily 表驱动', () => {
  const cases: [string, string][] = [
    ['deepseek-v4.1-flash', 'deepseek'],
    ['deepseek-flash', 'deepseek'],
    ['gpt-5', 'openai'],
    ['claude-sonnet-4', 'claude'],
    ['gemini-2.5-pro', 'gemini'],
    ['grok-4', 'grok'],
    ['kimi-k2', 'kimi'],
    ['glm-4.6', 'glm'],
    ['qwen-max', 'qwen'],
    ['MiniMax-M2', 'minimax'],
    ['foo-bar', 'undefined'],
  ]
  it.each(cases)('%s → %s', (modelId, expected) => {
    expect(matchModelFamily(modelId)).toBe(expected === 'undefined' ? undefined : expected)
  })

  it('modelId 末段优先：网关前缀不遮蔽模型家族', () => {
    expect(matchModelFamily('openai/gpt-5')).toBe('openai')
    expect(matchModelFamily('deepseek-ai/deepseek-v4')).toBe('deepseek')
    expect(matchModelFamily('gateway/claude-sonnet-4', 'ignored', 'openai')).toBe('claude')
  })

  it('整串 id 与显示名依次回退', () => {
    expect(matchModelFamily('accounts/fireworks/models/gpt-5')).toBe('openai')
    expect(matchModelFamily('deepseek/v4')).toBe('deepseek')
    expect(matchModelFamily('deepseek-v4.1-flash', 'DeepSeek-V4.1-Flash')).toBe('deepseek')
    expect(matchModelFamily('opaque-id', 'Claude Sonnet 4')).toBe('claude')
    expect(matchModelFamily('opaque-id', '通义千问 Max')).toBe('qwen')
    expect(matchModelFamily('opaque-id')).toBeUndefined()
  })

  it('provider 映射：openai-codex / anthropic / z.ai / dashscope / minimax-cn', () => {
    expect(matchModelFamily(undefined, undefined, 'openai-codex')).toBe('openai')
    expect(matchModelFamily(undefined, undefined, 'anthropic')).toBe('claude')
    expect(matchModelFamily(undefined, undefined, 'z.ai')).toBe('glm')
    expect(matchModelFamily(undefined, undefined, 'dashscope')).toBe('qwen')
    expect(matchModelFamily(undefined, undefined, 'minimax-cn')).toBe('minimax')
    expect(matchModelFamily(undefined, undefined, '  OpenAI-Codex  ')).toBe('openai')
    expect(matchModelFamily(undefined, undefined, 'unknown-provider')).toBeUndefined()
    expect(providerFamilies.get('deepseek')).toBe('deepseek')
  })
})
