import { useTileFit } from './fitTiles.js'

// Fit-to-room for the values of a tile (fs52-tiles-real-fit). A value that is wider than the room its tile gives it (`3840×2160`, `2160p`, `home.sky-hua.xyz`, `Moonlight macOS Enhanced`) is not cut with an
// ellipsis: its font shrinks to fit, down to 60 %, and below that it wraps (`data-fit-wrap`, tilefit.css). The text of the person's host decides the width, so the tile reads it as it is drawn.
export const FIT_SELECTOR = '.m-empty-basic > b, .m-calm__title, .m-b2empty .m-b2__btn, .m-b2plate b, .m-b2item b, .m-calh__blocks b, .m-calh__now b, .m-dsmall__value > span, .m-b3v__value, .m-b3d__mode, .m-b2__name, .m-caln__name, .m-tnet__name, .m-daddr__value b, .m-tnet__ip, .m-calh__pairs dd, .m-calh__line, .m-caln__sub, .m-b2__line, .m-b2__cap, .m-tfacts__os'
export const FIT_MIN = 0.6
export const MIN_PX = 11

/** The scale an element of `need` px content needs to fit `room` px: 1 when it fits, FIT_MIN..1 when shrinking is enough, null when it needs the wrap. */
export function fitScale(need, room, min = FIT_MIN) {
  if (!(room > 8) || !(need > room + 0.5)) return 1
  const k = (room - 0.5) / need
  return k >= min ? k : null
}

/** A label with a detail (`版本 · 2026.1107.232322`, `网络 · 以太网 11`): one line; when it is wider than its room it tries MIN_PX, then says only its first words (`data-fit-short`: the full text stays in the pill's title). Never wraps, an ellipsis is the last resort of a room that cannot hold even those. */
export function fitDetail(el) {
  el.removeAttribute('data-fit-short'); el.style.removeProperty('font-size')
  const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return
  const size = parseFloat(cs.fontSize), room = el.clientWidth
  if (!(size > 0) || !(room > 8) || !(el.scrollWidth > room + 0.5)) return
  if (size > MIN_PX) { el.style.fontSize = `${MIN_PX}px`; if (el.scrollWidth <= room + 0.5) return; el.style.removeProperty('font-size') }
  el.setAttribute('data-fit-short', '')
  if (size > MIN_PX && el.scrollWidth > room + 0.5) el.style.fontSize = `${MIN_PX}px`
}

function measure(el) {
  const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return
  const size = parseFloat(cs.fontSize); if (!(size > 0)) return
  let room = el.clientWidth
  const tile = el.closest('.m-b2plate') || el.closest('.m-tile, .m-dcard, .m-dsmall') // the inner plate of a tile is the room, not the whole tile
  if (tile) { const t = tile.getBoundingClientRect(), pc = getComputedStyle(tile), lim = t.right - (parseFloat(pc.paddingRight) || 0) - el.getBoundingClientRect().left; room = room > 0 ? Math.min(room, lim) : lim }
  // a padded value (the button of an empty state) shrinks its text only: the padding stays, so it is not part of what is measured
  const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0)
  const k = fitScale(el.scrollWidth - pad, room - pad, Math.max(FIT_MIN, Math.min(1, MIN_PX / size))) // never below 11 px: a value that would need less wraps at its own size
  if (k === 1) return
  return k === null ? null : `${(size * k).toFixed(2)}px`
}

function fitElements(labels) {
  for (const el of labels) { el.style.removeProperty('font-size'); el.removeAttribute('data-fit-wrap') }
  const sizes = labels.map(measure)
  labels.forEach((el, i) => {
    if (sizes[i] === null) el.setAttribute('data-fit-wrap', '')
    else if (sizes[i]) el.style.fontSize = sizes[i]
  })
}

export function fitElement(el) { fitElements([el]) }

/** Fits every value of the tiles under `rootRef` after it is drawn, when a tile or the window changes size, and when a value changes (one pass per frame). */
export function useFitText(rootRef) {
  useTileFit(rootRef, (roots) => {
    fitElements(roots.flatMap((root) => [...root.querySelectorAll(FIT_SELECTOR)]))
    for (const root of roots) {
      for (const el of root.querySelectorAll('[data-fit-detail]')) fitDetail(el)
    }
  })
}
