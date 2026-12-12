import assert from 'node:assert/strict'
import test from 'node:test'
import { createLogTail } from '../src/diagnostics/index.js'

const reply = (bytes, size, range = 'incremental') => new Response(bytes, {
  headers: { 'X-Log-Size': String(size), 'X-Log-Range': range },
})

test('tail shares a request, retries at the same byte, keeps 304 and replaces after rotation', async () => {
  const offsets = []
  const bytes = new TextEncoder().encode('界\n')
  const replies = [reply('好\n', 100, 'full'), new Response(null, { status: 503 }),
    new Response(null, { status: 304 }), reply(bytes.slice(0, 1), 101),
    reply(bytes.slice(1), 104), reply('new\n', 4, 'full')]
  const read = createLogTail((offset) => { offsets.push(offset); return replies.shift() })
  const first = read()
  assert.equal(first, read())
  assert.equal(await first, '好\n')
  await assert.rejects(read, /503/)
  assert.equal(await read(), '好\n')
  assert.equal(await read(), '好\n')
  assert.equal(await read(), '好\n界\n')
  assert.equal(await read(), 'new\n')
  assert.deepEqual(offsets, [0, 100, 100, 100, 101, 104])
})

test('tail bounds retained lines and restarts after an incomplete snapshot', async () => {
  const offsets = []
  const replies = [reply('abc', 3), reply('abcd\ndef\n', 9), new Response('legacy')]
  const read = createLogTail((offset) => { offsets.push(offset); return replies.shift() }, { max: 6 })
  assert.equal(await read(), 'abc')
  assert.equal(await read(), 'def\n')
  assert.equal(await read(), 'legacy')
  assert.deepEqual(offsets, [0, 0, 9])
})

test('wide logs and excessively long unterminated lines restart at a bounded snapshot', async () => {
  const offsets = []
  const replies = [reply(Buffer.from('\ufeff字\n', 'utf16le'), 6), reply('a\n', 2), reply('012345', 8), reply('ok\n', 11)]
  const read = createLogTail((offset) => { offsets.push(offset); return replies.shift() }, { max: 5 })
  assert.equal(await read(), '字\n')
  assert.equal(await read(), 'a\n')
  assert.equal(await read(), 'a\n')
  assert.equal(await read(), 'ok\n')
  assert.deepEqual(offsets, [0, 0, 2, 0])
})
