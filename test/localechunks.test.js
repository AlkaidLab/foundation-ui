import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { localeChunks } from '../src/build/localeChunks.js'
import { TEXT_CODES, TEXT_MODULES } from '../src/locale/texts/index.js'

test('both renderers can load one complete dictionary without eagerly importing the others', async () => {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const plugin = localeChunks(root)
  const registry = await plugin.load(root + 'src/locale/texts/index.js')
  assert.ok(!registry.includes('import zh_TW_'))
  for (const code of TEXT_CODES) {
    const name = 'virtual:foundation-locale/' + code
    assert.ok(registry.includes(`import("${name}")`))
    const pack = await plugin.load(plugin.resolveId(name))
    for (const module of TEXT_MODULES) assert.ok(pack.includes(`/texts/${code}/${module}.js`))
  }
  assert.equal(await plugin.load('unrelated.js'), undefined)
})
