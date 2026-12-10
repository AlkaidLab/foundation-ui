import test from 'node:test'
import assert from 'node:assert/strict'
import { createAccentPreview } from '../src/appearance/accentPreview.js'

test('slow palette calculations coalesce drag input and a dismissed picker ignores late results', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const requests = []
  const sheets = []
  let worker
  class PaletteWorker {
    constructor() { worker = this }
    postMessage(theme) { requests.push(theme.light) }
    terminate() { this.terminated = true }
    reply(css) { this.onmessage({ target: this, data: css }) }
  }

  const previousDocument = globalThis.document
  const previousWorker = globalThis.Worker
  globalThis.Worker = PaletteWorker
  globalThis.document = {
    createElement: () => ({ remove() { sheets.splice(sheets.indexOf(this), 1) } }),
    head: { appendChild(sheet) { sheets.push(sheet); return sheet } },
  }
  t.after(() => {
    if (previousDocument === undefined) delete globalThis.document
    else globalThis.document = previousDocument
    if (previousWorker === undefined) delete globalThis.Worker
    else globalThis.Worker = previousWorker
  })

  const preview = createAccentPreview()
  preview.update({ light: '#112233' })
  preview.update({ light: '#334455' })
  preview.update({ light: '#556677' })
  t.mock.timers.tick(500)
  assert.deepEqual(requests, ['#112233'])
  worker.reply('first palette')
  assert.equal(sheets[0].textContent, 'first palette')
  preview.update({ light: '#778899' })
  assert.deepEqual(requests, ['#112233'])
  t.mock.timers.tick(120)
  assert.deepEqual(requests, ['#112233', '#778899'])
  const firstWorker = worker
  preview.clear()
  assert.equal(sheets.length, 0)
  assert.ok(firstWorker.terminated)
  preview.update({ light: '#aabbcc' })
  firstWorker.reply('stale palette')
  assert.equal(sheets.length, 0)
  worker.reply('reopened palette')
  assert.equal(sheets[0].textContent, 'reopened palette')
  preview.update({ light: '#000000' })
  const release = preview.finish()
  preview.clear() // The native picker can blur after dispatching its final change.
  assert.equal(sheets[0].textContent, 'reopened palette')
  release()
  assert.equal(sheets.length, 0)
  t.mock.timers.tick(500)
  assert.equal(requests.length, 3)
})
