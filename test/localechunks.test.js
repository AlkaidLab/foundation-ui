import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createLocalePacks } from '../src/locale/packs.js'
import { localeChunks } from '../src/build/localeChunks.js'
import { TEXT_CODES, TEXT_MODULES } from '../src/locale/texts/index.js'

test('both renderers can load one complete dictionary without eagerly importing the others', async () => {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const plugin = localeChunks(root)
  const registry = await plugin.load(root + 'src/locale/texts/index.js')
  assert.ok(!registry.includes('import zh_TW_'))
  assert.match(registry, /export const LANGUAGE_KEYWORDS = .*Sprache/)
  for (const code of TEXT_CODES) {
    const name = 'virtual:foundation-locale/' + code
    assert.ok(registry.includes(`import("${name}")`))
    const pack = await plugin.load(plugin.resolveId(name))
    for (const module of TEXT_MODULES) assert.ok(pack.includes(`/texts/${code}/${module}.js`))
  }
  assert.equal(await plugin.load('unrelated.js'), undefined)
})

test('a failed dictionary can be selected again and automatic retries wait for a cooldown', async (t) => {
  t.mock.method(console, 'warn', () => {})
  t.mock.timers.enable({ apis: ['Date'], now: 100 })
  let reads = 0
  const packs = createLocalePacks({ de: async () => {
    if (++reads < 3) throw new Error('offline')
    return { guide: { language: 'Sprache' } }
  } }, {})
  await packs.loadLocale('de')
  assert.equal(packs.partialFor('de', 'guide'), null)
  assert.equal(reads, 1)
  await packs.loadLocale('de')
  assert.equal(reads, 2)
  t.mock.timers.tick(30_000)
  packs.partialFor('de', 'guide')
  packs.partialFor('de', 'guide')
  assert.equal(reads, 3)
  await packs.loadLocale('de')
  assert.equal(packs.partialFor('de', 'guide').language, 'Sprache')
})
