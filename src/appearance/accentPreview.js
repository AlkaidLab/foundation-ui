import { themeCss } from '../tokens/theme.js'

// One palette in flight, one pending colour. Intermediate pointer positions never queue up.
export function createAccentPreview() {
  const interval = 120
  let worker = null
  let unavailable = false
  let pending = null
  let sheet = null
  let timer = 0
  let busy = false

  function paint(css) {
    sheet ??= document.head.appendChild(document.createElement('style'))
    sheet.textContent = css
  }

  function stop() {
    clearTimeout(timer)
    timer = 0
    pending = null
    busy = false
    worker?.terminate()
    worker = null
  }

  function clear() {
    stop()
    sheet?.remove()
    sheet = null
  }

  // Keep the painted colour until the saved stylesheet takes over. Blur or
  // a new picker session only clears its own preview sheet.
  function finish() {
    stop()
    const painted = sheet
    sheet = null
    return () => painted?.remove()
  }

  function submit() {
    timer = 0
    if (!pending) return
    const theme = pending
    pending = null
    busy = true
    worker.postMessage(theme)
    worker.onmessage = ({ data, target }) => {
      if (target !== worker) return
      paint(data)
      busy = false
      // Cap whole-window restyles even on a fast machine.
      timer = setTimeout(submit, interval)
    }
    worker.onerror = ({ target }) => {
      if (target !== worker) return
      const latest = pending || theme
      clear()
      unavailable = true
      update(latest)
    }
  }

  function update(theme) {
    if (!worker && !unavailable) {
      try {
        worker = new Worker(new URL('./accentPreviewWorker.js', import.meta.url), { type: 'module' })
      } catch {
        unavailable = true
      }
    }
    if (unavailable) {
      // Some hosts restrict workers. Only compute on the UI thread after input goes quiet.
      clearTimeout(timer)
      timer = setTimeout(() => paint(themeCss(theme)), 200)
      return
    }
    pending = theme
    if (!busy && !timer) submit()
  }

  return { update, clear, finish }
}
