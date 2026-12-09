// The bitrate ceiling (max_bitrate) as the Web UI and the panel both show and write it. One place, so the two cannot disagree.
// The host keeps it in Kbps and answers it as a string ("65000"); a key the config file does not have is not sent at all.
// 0 is not "no limit" and not "off": the client decides the bitrate (the host's default), so the word for it is 自动 / Automatic.

/** The presets of the chips, in Mbps (0 = automatic). */
export const BITRATE_PRESETS_MBPS = Object.freeze([0, 20, 40, 80, 120, 200])
/** The lowest non-automatic bitrate on the shared slider, in Kbps (0.5 Mbps, matching Moonlight v+). */
export const BITRATE_SLIDER_MIN_KBPS = 500
/** The top of the shared slider: 68 positions after automatic, ending at 800 Mbps (matching Moonlight v+). */
export const BITRATE_SLIDER_MAX_PROGRESS = 68
/** Kept for callers that use the logical range for nudge buttons and labels. */
export const BITRATE_SLIDER_MAX_MBPS = 800

// Piecewise-linear bitrate scale matching Moonlight v+ (BitrateCardController.kt):
//   0.5-5 Mbps:   0.5 Mbps step  (9 steps,  positions 1..10)
//   5-20 Mbps:    1 Mbps step    (15 steps, positions 10..25)
//   20-50 Mbps:   2 Mbps step    (15 steps, positions 25..40)
//   50-100 Mbps:  5 Mbps step    (10 steps, positions 40..50)
//   100-200 Mbps: 10 Mbps step   (10 steps, positions 50..60)
//   200-400 Mbps: 50 Mbps step   (4 steps,  positions 60..64)
//   400-800 Mbps: 100 Mbps step  (4 steps,  positions 64..68)
// Position 0 is automatic (the client decides).
const SEGMENTS_KBPS = Object.freeze([
  { to: 5000, step: 500 },
  { to: 20000, step: 1000 },
  { to: 50000, step: 2000 },
  { to: 100000, step: 5000 },
  { to: 200000, step: 10000 },
  { to: 400000, step: 50000 },
  { to: 800000, step: 100000 },
])
const TICKS_KBPS = Object.freeze((() => {
  const ticks = [0, BITRATE_SLIDER_MIN_KBPS]
  for (const { to, step } of SEGMENTS_KBPS) {
    for (let k = ticks[ticks.length - 1] + step; k <= to; k += step) ticks.push(k)
  }
  return ticks
})())

/** Whole Kbps from what the host sent: a number or a numeric string; a missing, empty, negative or unreadable value is 0 (automatic), never a made-up number. */
export function bitrateKbps(raw) {
  const n = Math.round(Number(raw))
  return Number.isFinite(n) && n > 0 ? n : 0
}

/** The slider position (whole Mbps) of a stored value: 0 for automatic. The stored value itself is not rewritten by showing it. */
export const bitrateSliderMbps = (raw) => Math.round(bitrateKbps(raw) / 1000)

/** The slider position of a stored Kbps value: the nearest tick on the segmented scale (ties round up; a value between two positions is shown at the closer one, in its own words by bitrateText); 0 is automatic. */
export function bitrateSliderProgress(raw) {
  const kbps = bitrateKbps(raw)
  if (kbps <= 0) return 0
  let best = 1
  let bestDistance = Infinity
  for (let i = 1; i < TICKS_KBPS.length; i += 1) {
    const distance = Math.abs(kbps - TICKS_KBPS[i])
    if (distance <= bestDistance) { best = i; bestDistance = distance }
  }
  return best
}

/** The whole Kbps of a slider position; zero is always automatic, a position outside the track is the nearest end. */
export function bitrateFromProgress(value) {
  const p = Math.min(BITRATE_SLIDER_MAX_PROGRESS, Math.max(0, Math.round(Number(value) || 0)))
  return TICKS_KBPS[p]
}

/** Fractions (0..1 of the track) of the visible marks: automatic (0) and each step-size transition (5, 20, 50, 100, 200 and 400 Mbps). */
export const bitrateSegmentMarks = Object.freeze([0, 5000, 20000, 50000, 100000, 200000, 400000].map((kbps) => (kbps ? bitrateSliderProgress(kbps) : 0) / BITRATE_SLIDER_MAX_PROGRESS))

/**
 * The positions of a segmented bitrate slider that is limited to minKbps..maxKbps (a live session's target is never automatic and starts at 0.5 Mbps): { min, max } in slider positions.
 * Pass them as :min / :max of the slider together with bitrateSliderProgress / bitrateFromProgress, so a page with a limited range draws the same scale as the one with automatic.
 */
export function bitrateSliderSpan(minKbps = 0, maxKbps = BITRATE_SLIDER_MAX_MBPS * 1000) {
  return { min: bitrateSliderProgress(minKbps), max: bitrateSliderProgress(maxKbps) }
}

/**
 * Fractions (0..1 of the slider) where the values of the chips stand, so a mark sits under the value a chip writes: presets in Mbps (0 = automatic has no mark, it is the start of the track).
 * `minKbps` / `maxKbps` are the limits of the slider (see bitrateSliderSpan); a preset outside them has no mark.
 */
export function bitrateChipMarks(presetsMbps = BITRATE_PRESETS_MBPS, minKbps = 0, maxKbps = BITRATE_SLIDER_MAX_MBPS * 1000) {
  const { min, max } = bitrateSliderSpan(minKbps, maxKbps)
  const marks = new Set()
  for (const m of presetsMbps) {
    const p = bitrateSliderProgress(m * 1000)
    if (m > 0 && p > min && p <= max && max > min) marks.add((p - min) / (max - min))
  }
  return Object.freeze([...marks].sort((a, b) => a - b))
}

/** The value to store for a slider position in Mbps (whole Kbps, never a float such as 65432.00000000001). */
export const bitrateFromMbps = (mbps) => {
  const n = Math.round(Number(mbps))
  return Number.isFinite(n) && n > 0 ? n * 1000 : 0
}

/** "65 Mbps", "65.4 Mbps", "0.5 Mbps"; '' for automatic. */
export const bitrateMbpsText = (raw) => {
  const kbps = bitrateKbps(raw)
  return kbps ? `${Math.round(kbps / 100) / 10} Mbps` : ''
}

/** The words for a stored value: its Mbps, or `autoText` for automatic. */
export const bitrateText = (raw, autoText) => bitrateMbpsText(raw) || autoText

/** Chips for the presets (values in Kbps, so a chip is chosen by equality and writes exactly what it names), plus one for a stored value that is none of them. */
export function bitrateChips(raw, autoText, presets = BITRATE_PRESETS_MBPS) {
  const kbps = bitrateKbps(raw)
  const chips = presets.map((m) => ({ value: m * 1000, label: m === 0 ? autoText : `${m} Mbps` }))
  if (kbps > 0 && !chips.some((c) => c.value === kbps)) chips.push({ value: kbps, label: bitrateMbpsText(kbps) })
  return chips.sort((a, b) => a.value - b.value) // automatic first, then by size: the same order on the Web UI and the panel
}

/**
 * The next value of a step button along the segmented scale (steps, + or -) inside 0..maxMbps.
 * Automatic steps up to the lowest non-automatic tick (0.5 Mbps) and that tick steps back to automatic:
 * the buttons never jump from "the client decides" to the top of the range.
 */
export function bitrateNudge(raw, deltaSteps = 1, maxMbps = BITRATE_SLIDER_MAX_MBPS) {
  const step = Math.trunc(Number(deltaSteps) || 0)
  const maxKbps = Math.max(0, Math.round((Number(maxMbps) || 0) * 1000))
  const current = bitrateKbps(raw)
  if (step === 0) return Math.min(maxKbps, current)
  if (current > maxKbps) return maxKbps
  const maxProgress = bitrateSliderProgress(maxKbps)
  // At or past the last tick under the cap there is no step up: keep the value instead of pulling it back to that tick.
  if (step > 0 && current >= bitrateFromProgress(maxProgress)) return Math.min(maxKbps, current)
  let pos = bitrateSliderProgress(current)
  if (step > 0 && bitrateFromProgress(pos) > current) pos -= 1
  else if (step < 0 && bitrateFromProgress(pos) < current) pos += 1
  const next = Math.min(maxProgress, Math.max(0, pos + step))
  return Math.min(maxKbps, bitrateFromProgress(next))
}
