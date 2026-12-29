import { ref } from 'vue'
import { HOST_CONSENT_KEY, HOST_ERRORS_KEY, markErrorsNoticeSeen, errorsNoticeSeen, answeredConsent, normalizeConsent, normalizeErrors, readConsent, readErrors, storedConsent, writeConsent, writeErrors } from '../telemetry/index.js'

// The two choices about what leaves the computer, shared by both products and every window (telemetry/consent.js): the host keeps each (config keys telemetry_errors and telemetry_consent), the storage
// of the window caches it so a page can decide before the host answers. `api` is the product's transport ({ getJson, postJson }).
//   errors  'on' | 'off'          error reports (redacted error text, version, system, page). On until the person turns it off.
//   consent 'on' | 'off'          usage statistics. On until the person turns it off (nobody is asked); `answer` is the person's choice. A stored 'ask' of an older version reads as the default.
export const CONSENT_EVENT = 'foundation-telemetry-consent'
export const ERRORS_EVENT = 'foundation-telemetry-errors'
export const ERRORS_REQUEST_EVENT = 'foundation-telemetry-errors-request'
const consent = ref(readConsent())
const errors = ref(readErrors())
export const privacySaving = ref('')
export const privacySaveFailed = ref(false)
let revision = 0
// whether the window knows the person's own answer about usage statistics: from its own cache at once, else when the host has answered (or has failed to). A page that sends something because of the choice waits for this, not for a guess.
const loaded = ref(storedConsent() !== null)
const announce = (name, detail) => { try { window.dispatchEvent(new CustomEvent(name, { detail })) } catch { /* no window */ } }

// The original single switch stored the literal "off". Other usage spellings
// do not disable error reports on the host.
const hostChoices = config => ({
  [HOST_CONSENT_KEY]: answeredConsent(config[HOST_CONSENT_KEY]),
  [HOST_ERRORS_KEY]: answeredConsent(config[HOST_ERRORS_KEY]) ?? (config[HOST_CONSENT_KEY] === 'off' ? 'off' : null),
})

export function useTelemetryConsent({ api = null } = {}) {
  const validConfig = config => config && typeof config === 'object' && !Array.isArray(config) &&
    config.status !== false && config.status !== 'false'
  const apply = (key, value) => {
    if (key === HOST_CONSENT_KEY) {
      consent.value = value
      // Keep readErrors() independent even on the first usage-only change.
      writeErrors(errors.value)
      writeConsent(value)
      announce(CONSENT_EVENT, value)
    } else {
      errors.value = value
      writeErrors(value)
      announce(ERRORS_EVENT, value)
    }
  }

  async function refresh() {
    if (privacySaving.value) return consent.value
    const request = ++revision
    try {
      if (!api) return consent.value
      const config = await api.getJson('/api/config')
      if (request !== revision || !validConfig(config)) return consent.value
      const { [HOST_CONSENT_KEY]: usage, [HOST_ERRORS_KEY]: reports } = hostChoices(config)
      if (reports) apply(HOST_ERRORS_KEY, reports)
      if (usage) { consent.value = usage; writeErrors(errors.value); writeConsent(usage) }
      // Migrate only real cached answers. A missing key is not permission to
      // turn an older host's single opt-out back on.
      if (!usage && storedConsent() !== null) await save(HOST_CONSENT_KEY, consent.value, true)
      else if (!reports && errors.value === 'off') await save(HOST_ERRORS_KEY, 'off', true)
    } catch { /* keep the last known answer while the host is unavailable */ }
    finally {
      if (request === revision) {
        loaded.value = true
        announce(CONSENT_EVENT, consent.value)
      }
    }
    return consent.value
  }

  async function save(key, value, migrating = false) {
    // Both controls write the full host configuration. Do not overlap two read-modify-writes.
    if (privacySaving.value) return false
    if (!migrating) ++revision
    const previous = key === HOST_CONSENT_KEY ? consent.value : errors.value
    privacySaveFailed.value = false
    privacySaving.value = key
    loaded.value = true
    // Stop the local collector immediately. Enabling waits for the host.
    if (!migrating && value === 'off') apply(key, value)
    let confirmed = previous
    try {
      if (api) {
        const config = await api.getJson('/api/config')
        if (!validConfig(config)) throw new Error()
        const choices = hostChoices(config)
        const other = key === HOST_CONSENT_KEY ? HOST_ERRORS_KEY : HOST_CONSENT_KEY
        if (choices[other]) apply(other, choices[other])
        // A second window may have saved a choice since refresh() read the host.
        if (migrating && choices[key]) {
          apply(key, choices[key])
          return true
        }
        confirmed = choices[key] ?? previous
        const next = { ...config, [key]: value }
        // Preserve the independent error choice when changing the legacy single switch.
        if (key === HOST_CONSENT_KEY && !answeredConsent(config[HOST_ERRORS_KEY])) {
          next[HOST_ERRORS_KEY] = errors.value
        }
        let result
        try {
          result = await api.postJson('/api/config', next)
        } catch {
          // A dropped response may follow a successful save. Never repeat the write.
          const saved = await api.getJson('/api/config')
          if (!validConfig(saved) || answeredConsent(saved[key]) !== value) throw new Error()
          result = { status: true }
        }
        if (result?.status !== true && result?.status !== 'true') throw new Error()
      }
      if (!migrating && value === 'on') apply(key, value)
      return true
    } catch {
      apply(key, confirmed)
      privacySaveFailed.value = true
      return false
    } finally {
      privacySaving.value = ''
    }
  }
  const answer = value => save(HOST_CONSENT_KEY, normalizeConsent(value))
  const setErrors = value => save(HOST_ERRORS_KEY, normalizeErrors(value))
  // the box of the report sheet sits in a component that has no composable: it asks through this event, and the composable of the product keeps and saves the answer
  if (typeof window !== 'undefined') window.addEventListener(ERRORS_REQUEST_EVENT, (event) => { void setErrors(event.detail) })
  return { consent, errors, loaded, refresh, answer, setErrors, errorsNoticeSeen, markErrorsNoticeSeen }
}
