/** Unit assertions for the shared settings-write retry helper. */
import { describe, expect, it } from 'vitest'
import { setWithRetry } from '../src/client/settings-write.ts'

describe('settings-write: setWithRetry', () => {
  it('首写成功不重试', async () => {
    let calls = 0
    const scope = { set: async () => { calls += 1; return true } }
    await expect(setWithRetry(scope as never, 'sliderTheme', 'neon')).resolves.toEqual({ ok: true, retried: false })
    expect(calls).toBe(1)
  })

  it('首写被锁只重试一次：第二次成功返回 retried；抛错与连续拒绝返回 ok=false', async () => {
    let calls = 0
    const flaky = { set: async () => { calls += 1; return calls === 2 } }
    await expect(setWithRetry(flaky as never, 'sliderTheme', 'neon')).resolves.toEqual({ ok: true, retried: true })
    expect(calls).toBe(2)
    let failures = 0
    const throwing = { set: async () => { failures += 1; throw new Error('lock') } }
    await expect(setWithRetry(throwing as never, 'sliderTheme', 'neon')).resolves.toEqual({ ok: false, retried: true })
    expect(failures).toBe(2)
  })
})
