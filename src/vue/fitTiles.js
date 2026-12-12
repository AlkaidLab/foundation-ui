import { onBeforeUnmount, onMounted } from 'vue'

const roots = new WeakMap()
const TILE = '.m-tile, .m-dcard, .m-dsmall'

/** A text edit invalidates its tile. Grid changes and font loads invalidate every tile.
 * Rows and labels share a frame, in registration order, so hidden rows are fitted first.
 */
export function observeTileFits(root, fit) {
  let group = roots.get(root)
  if (!group) {
    const handlers = new Set(), dirty = new Set(), seen = new Set()
    let frame = 0, all = false
    const run = () => {
      frame = 0
      const targets = all ? [root] : [...dirty].filter((el) => root.contains(el))
      if (all && resize) {
        for (const el of seen) if (!root.contains(el)) { resize.unobserve(el); seen.delete(el) }
        for (const el of root.querySelectorAll(TILE)) {
          if (!seen.has(el)) { seen.add(el); resize.observe(el) }
        }
      }
      dirty.clear()
      all = false
      for (const handler of handlers) handler(targets)
    }
    function queue(tile) {
      if (!handlers.size) return
      if (!tile || tile === root) all = true
      else dirty.add(tile)
      if (!frame) frame = requestAnimationFrame(run)
    }
    const refresh = () => queue(root)
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver((entries) => {
      for (const { target } of entries) queue(target)
    })
    const mutation = typeof MutationObserver === 'undefined' ? null : new MutationObserver((records) => {
      for (const { target } of records) {
        const el = target.nodeType === 1 ? target : target.parentElement
        queue(el?.closest(TILE))
        if (all) break
      }
    })
    resize?.observe(root)
    mutation?.observe(root, { childList: true, characterData: true, subtree: true })
    const fonts = root.ownerDocument?.fonts
    fonts?.ready?.then(refresh)
    fonts?.addEventListener?.('loadingdone', refresh)
    group = { handlers, refresh, stop() {
      resize?.disconnect()
      mutation?.disconnect()
      fonts?.removeEventListener?.('loadingdone', refresh)
      if (frame) cancelAnimationFrame(frame)
      roots.delete(root)
    } }
    roots.set(root, group)
  }
  group.handlers.add(fit)
  group.refresh()
  return () => {
    if (group.handlers.delete(fit) && !group.handlers.size) group.stop()
  }
}

export function useTileFit(rootRef, fit) {
  let stop
  onMounted(() => { if (rootRef.value) stop = observeTileFits(rootRef.value, fit) })
  onBeforeUnmount(() => stop?.())
}
