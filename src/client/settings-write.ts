/**
 * One settings write with a single self-heal retry, shared by the thinking-levels
 * card and the separate slider-appearance drawer. A false return means the host
 * refused the optimistic lock — the client has already completed its recover()
 * (a fresh describe folded into the mirror) by the time resolve lands, so an
 * immediate second attempt carries a fresh revision: the machine equivalent of
 * the user's proven click-it-twice workaround.
 */
import type { SettingsScope } from './scope-face.ts'

export async function setWithRetry(scope: SettingsScope<unknown>, field: string, value: unknown): Promise<{ ok: boolean; retried: boolean }> {
  const ok1 = await scope.set(field, value).catch(() => false)
  if (ok1) return { ok: true, retried: false }
  await new Promise((resolve) => setTimeout(resolve, 350))
  const ok2 = await scope.set(field, value).catch(() => false)
  return { ok: ok2, retried: true }
}
