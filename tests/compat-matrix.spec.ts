import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  engines: { dsh: string }
  peerDependencies: Record<string, string>
}
const manifests = ['dsh.plugin.json'].map(name => JSON.parse(readFileSync(new URL('../' + name, import.meta.url), 'utf8')) as { engines?: { dsh?: string } })
const TARGET_HOSTS = ['0.3.0-rc.4', '0.3.0-rc.5', '0.4.0-alpha.1', '0.4.0-alpha.2', '0.4.0-alpha.3', '0.4.0-rc.1', '0.4.0-rc.2', '0.4.1-alpha.1']
const HOST_PEERS = ['@deepseek-ai/dsh-api-remotes', '@deepseek-ai/dsh-api-session-controller', '@deepseek-ai/dsh-client-locale', '@deepseek-ai/dsh-client-ui-model-selection', '@deepseek-ai/dsh-client-ui-renderer', '@deepseek-ai/dsh-client-ui-settings', '@deepseek-ai/dsh-client-ui-slots']

describe('cross-version host declarations (0.3.0-rc.4 → 0.4.1-alpha.1)', () => {
  it('keeps the bounded engines range and keeps both manifests in sync', () => {
    expect(pkg.engines.dsh).toBe('>=0.1.0-rc.8 <0.5.0-0')
    for (const manifest of manifests) expect(manifest.engines?.dsh).toBe(pkg.engines.dsh)
  })

  it.each(HOST_PEERS)('%s enumerates every target host exactly once', (peer) => {
    const versions = pkg.peerDependencies[peer].split(' || ')
    expect(new Set(versions).size).toBe(versions.length)
    for (const host of TARGET_HOSTS) expect(versions).toContain(host)
  })
})
