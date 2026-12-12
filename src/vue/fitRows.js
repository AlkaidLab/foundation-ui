import { useTileFit } from './fitTiles.js'

// Fit-to-room for the rows of a tile (fs52-tiles-real-fit). A list, a row of chips or a block stack that has more entries than its tile has room for does not end in a cut row: it shows the entries
// that fit whole and takes the rest out of the layout (display: none), so nothing is cut by the tile's edge or by the list's own clip and nothing overflows onto the title above. Mark the container with
// `data-fit-rows` (it keeps its first entry) or `data-fit-rows="drop"` (even the first entry goes when it has no room). The entries are the container's children; the last visible entry goes first.
export const FIT_ROWS_SELECTOR = '[data-fit-rows]'
const EPS = 0.75

/** The entries of `box` that stick out of its room: below the tile's content edge (or the box's own clip), or above the box's top. */
export function overflowing(box, kids) {
  const tile = box.closest('.m-tile') || box
  const tr = tile.getBoundingClientRect(), tcs = getComputedStyle(tile)
  const br = box.getBoundingClientRect(), bcs = getComputedStyle(box)
  let bottom = tr.bottom - (parseFloat(tcs.paddingBottom) || 0)
  if (bcs.overflowY !== 'visible') bottom = Math.min(bottom, br.bottom)
  const top = br.top // a box of fixed room whose entries sit at its end (justify-content: flex-end) overflows upward, over the title
  return kids.some((k) => { const r = k.getBoundingClientRect(); return r.height > 0 && (r.bottom > bottom + EPS || r.top < top - EPS) })
}

export function fitRows(box) { fitBoxes([box]) }

function fitBoxes(boxes) {
  // Restore together, then read all boxes before hiding one more row in each overflowing box.
  for (const box of boxes) {
    for (const k of box.children) if (k.hasAttribute('data-fit-hidden')) { k.style.removeProperty('display'); k.removeAttribute('data-fit-hidden') }
  }
  let active = boxes.filter((box) => getComputedStyle(box).display !== 'none').map((box) => ({
    box,
    keep: box.getAttribute('data-fit-rows') === 'drop' ? 0 : 1,
    shown: [...box.children].filter((k) => getComputedStyle(k).display !== 'none'),
  }))
  while (active.length) {
    active = active.filter(({ box, keep, shown }) => shown.length > keep && overflowing(box, shown))
    for (const { shown } of active) {
      const k = shown.pop()
      k.style.display = 'none'
      k.setAttribute('data-fit-hidden', '')
    }
  }
}

export function useFitRows(rootRef) {
  useTileFit(rootRef, (roots) => fitBoxes(roots.flatMap((root) => [...root.querySelectorAll(FIT_ROWS_SELECTOR)])))
}
