import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { onClockTick } from '../appearance/clockFaces.js'

export function useStreamClock(tag) {
  const at = ref(Date.now())
  const formatter = (options) => computed(() => {
    try { return new Intl.DateTimeFormat(tag.value, options) }
    catch { return new Intl.DateTimeFormat('en', options) }
  })
  const clock = formatter({ hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  const calendar = formatter({ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const day = computed(() => new Date(at.value).setHours(0, 0, 0, 0))
  let ticker
  onMounted(() => {
    at.value = Date.now()
    ticker = onClockTick((now) => { at.value = now }, () => true)
  })
  onBeforeUnmount(() => ticker?.stop())
  return {
    at,
    time: computed(() => clock.value.format(at.value)),
    date: computed(() => calendar.value.format(day.value)),
  }
}
