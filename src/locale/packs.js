import { canonicalLocale, resolveTexts } from './texts/resolve.js'

// English and Simplified Chinese are built into each component. Other locales
// add one shared dictionary, including Traditional Chinese over the Chinese base.
// The consuming app supplies its own Vue proxy, including in linked checkouts.
export function createLocalePacks(loaders, PARTIALS) {
  const pending = new Map()
  // Rendering many components after a failure must not cause a retry storm.
  // A language selection can explicitly retry immediately.
  const retryAfter = new Map()

  function loadLocale(locale) {
    const code = canonicalLocale(locale)
    if (!loaders[code] || PARTIALS[code]) return
    if (!pending.has(code)) {
      pending.set(code, loaders[code]()
        .then((pack) => { retryAfter.delete(code); PARTIALS[code] = pack })
        .catch((error) => {
          retryAfter.set(code, Date.now() + 30_000)
          console.warn('Could not load shared UI texts for ' + code, error)
        })
        .finally(() => pending.delete(code)))
    }
    return pending.get(code)
  }

  function partialFor(locale, name) {
    const code = canonicalLocale(locale)
    // A component may independently choose a language (e.g. the welcome
    // wizard). Its computed text updates once the overlay is available.
    if (loaders[code] && !PARTIALS[code] && (!retryAfter.has(code) || Date.now() >= retryAfter.get(code))) void loadLocale(code)
    return PARTIALS[code]?.[name] || null
  }

  const textTable = (name, locale, en, zh) => resolveTexts(en, zh, locale, partialFor(locale, name))
  return { PARTIALS, loadLocale, partialFor, textTable }
}
