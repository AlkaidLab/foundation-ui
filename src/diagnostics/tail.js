import { createLogByteDecoder, decodeLogBytes, utf16Of } from './encoding.js'
import { appendTail } from './logs.js'

// One reader per host and retention policy. Offsets count bytes on disk,
// never JS characters. A failed read leaves the last successful cursor intact.
export function createLogTail(request, { max = 4 * 1024 * 1024 } = {}) {
  let pending, decoder, offset = 0, text = ''
  async function read() {
    const response = await request(offset)
    if (response.status === 304) return text
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const size = Number(response.headers?.get('X-Log-Size'))
    const incremental = offset > 0 && response.headers?.get('X-Log-Range')?.trim().toLowerCase() === 'incremental'
    const bytes = response.arrayBuffer ? new Uint8Array(await response.arrayBuffer()) : null
    if (!incremental) decoder = createLogByteDecoder()
    const chunk = !bytes ? await response.text() : incremental ? decoder.push(bytes) : decodeLogBytes(bytes)
    text = appendTail(text, chunk, { incremental, max })
    // A snapshot can end mid-character. Show its last line but replace it
    // with a fresh snapshot next time. Delta lines are buffered by the decoder.
    // Wide logs require a whole-buffer decode. Bound an unterminated delta too.
    const canResume = incremental ? decoder.pendingBytes <= max : chunk.endsWith('\n') && !(bytes && utf16Of(bytes))
    offset = Number.isSafeInteger(size) && size > 0 && canResume ? size : 0
    if (!offset) decoder = null
    return text
  }
  return () => pending ??= read().finally(() => { pending = null })
}
