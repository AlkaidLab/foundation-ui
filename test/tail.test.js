import assert from 'node:assert/strict'
import test from 'node:test'
import { createLogTail } from '../src/diagnostics/index.js'

const reply = (bytes, size, range = 'incremental', generation = 'host-a') => new Response(bytes, {
  headers: { 'X-Log-Generation': generation, 'X-Log-Size': String(size), 'X-Log-Range': range },
})

test('tail shares a request, retries at the same byte, keeps 304 and replaces after rotation', async () => {
  const offsets = []
  const bytes = new TextEncoder().encode('界\n')
  const replies = [reply('好\n', 100, 'full'), new Response(null, { status: 503 }),
    new Response(null, { status: 304, headers: { 'X-Log-Generation': 'host-a' } }), reply(bytes.slice(0, 1), 101),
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
  const replies = [reply('abc', 3, 'full'), reply('abcd\ndef\n', 9, 'full'), new Response('legacy')]
  const read = createLogTail((offset) => { offsets.push(offset); return replies.shift() }, { max: 6 })
  assert.equal(await read(), 'abc')
  assert.equal(await read(), 'def\n')
  assert.equal(await read(), 'legacy')
  assert.deepEqual(offsets, [0, 0, 9])
})

test('wide logs and excessively long unterminated lines restart at a bounded snapshot', async () => {
  const offsets = []
  const replies = [reply(Buffer.from('\ufeff字\n', 'utf16le'), 6, 'full'), reply('a\n', 2, 'full'), reply('012345', 8), reply('ok\n', 11, 'full')]
  const read = createLogTail((offset) => { offsets.push(offset); return replies.shift() }, { max: 5 })
  assert.equal(await read(), '字\n')
  assert.equal(await read(), 'a\n')
  assert.equal(await read(), 'a\n')
  assert.equal(await read(), 'ok\n')
  assert.deepEqual(offsets, [0, 0, 2, 0])
})

test('a new log replaces the old prefix and discards partial bytes even if it grew', async () => {
  const requests = []
  const replies = [reply('old\n', 4, 'full'), reply('part', 8),
    reply('new\nnext\n', 9, 'full', 'host-b'), reply('end\n', 13, 'incremental', 'host-b')]
  const read = createLogTail((offset, headers) => {
    requests.push([offset, headers['X-Log-Generation']])
    assert.equal(headers['X-Log-Offset'], String(offset))
    return replies.shift()
  })
  assert.equal(await read(), 'old\n')
  assert.equal(await read(), 'old\n')
  assert.equal(await read(), 'new\nnext\n')
  assert.equal(await read(), 'new\nnext\nend\n')
  assert.deepEqual(requests, [[0, undefined], [4, 'host-a'], [8, 'host-a'], [9, 'host-b']])
})

test('stale 304 and mismatched deltas retry once from zero, unversioned hosts stay on snapshots', async () => {
  for (const stale of [new Response(null, { status: 304 }), reply('next\n', 9, 'incremental', 'host-b')]) {
    const offsets = []
    const replies = [reply('old\n', 4, 'full'), stale, new Response('new\n', { headers: { 'X-Log-Size': '4' } }), new Response('latest\n')]
    const read = createLogTail((offset) => { offsets.push(offset); return replies.shift() })
    assert.equal(await read(), 'old\n')
    assert.equal(await read(), 'new\n')
    assert.equal(await read(), 'latest\n')
    assert.deepEqual(offsets, [0, 4, 0, 0])
  }
})
