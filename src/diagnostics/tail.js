import { createLogByteDecoder, decodeLogBytes, utf16Of } from './encoding.js'
import { appendTail } from './logs.js'

// A cursor belongs to one host log generation. Legacy hosts without the
// generation header use bounded snapshots, never the download endpoint.
export function createLogTail(request, { max = 4 * 1024 * 1024, onSize } = {}) {
  let pending, decoder, generation, offset = 0, text = ''
  async function read() {
    const headers = { 'X-Log-Offset': String(offset) }
    if (offset) headers['X-Log-Generation'] = generation
    const response = await request(offset, headers)
    const nextGeneration = response.headers?.get('X-Log-Generation')
    const unchanged = response.status === 304
    if (!unchanged && !response.ok) throw new Error(`HTTP ${response.status}`)
    const incremental = response.headers?.get('X-Log-Range')?.trim().toLowerCase() === 'incremental'
    if (unchanged || incremental) {
      if (!offset) throw new Error('Expected a log snapshot')
      if (nextGeneration !== generation) {
        // A downgrade or a proxy stripping headers must not splice two logs.
        offset = 0
        decoder = null
        await response.body?.cancel()
        return read()
      }
      if (unchanged) return text
    }
    const size = Number(response.headers?.get('X-Log-Size'))
    const bytes = response.arrayBuffer ? new Uint8Array(await response.arrayBuffer()) : null
    const chunk = !bytes ? await response.text() : incremental ? decoder.push(bytes) : decodeLogBytes(bytes)
    text = appendTail(text, chunk, { incremental, max })
    // Wide logs need a whole decode. A snapshot ending mid-character must
    // be replaced, while the incremental decoder can buffer a partial line.
    const canResume = incremental ? decoder.pendingBytes <= max : chunk.endsWith('\n') && !(bytes && utf16Of(bytes))
    generation = nextGeneration
    const fileSize = Number.isSafeInteger(size) && size > 0 ? size : 0
    offset = generation && canResume ? fileSize : 0
    if (!offset) decoder = null
    else if (!incremental) decoder = createLogByteDecoder()
    onSize?.(fileSize)
    return text
  }
  return () => pending ??= read().finally(() => { pending = null })
}
