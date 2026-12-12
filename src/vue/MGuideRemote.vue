<script setup>
import { computed } from 'vue'
import MButton from './MButton.vue'
import MGroup from './MGroup.vue'
import MItem from './MItem.vue'
import MRemoteAccess from './MRemoteAccess.vue'
import { remoteAdvice, upnpState } from './guideModel.js'
import { fillText } from './guideTexts.js'

// The host checks adapters and public addresses. Neither determines how V+ will connect.
const props = defineProps({
  T: { type: Object, required: true },
  locale: { type: String, default: 'en' },
  state: { type: Object, default: () => ({}) },
  callbacks: { type: Object, default: () => ({}) },
})
const R = computed(() => props.T.remoteGuide)
const reach = computed(() => props.state.reach || { report: null, status: 'idle' })
const advice = computed(() => remoteAdvice(reach.value.report))
// the first answer is awaited; a re-check keeps the report on screen (the tutorial below asks for the check itself, and a page that disappears while it runs would ask again)
const checking = computed(() => !reach.value.report && (reach.value.status === 'loading' || reach.value.status === 'idle'))
const rechecking = computed(() => reach.value.status === 'loading')
const runReach = () => props.callbacks.checkReach?.(true)
void runReach()

const facts = computed(() => {
  const F = R.value.facts
  const a = advice.value
  const upnp = upnpState(props.state.network)
  return [
    { icon: a.direct === 'works' || a.direct === 'possible' ? 'check_circle' : 'info', ok: a.direct === 'works' || a.direct === 'possible', text: { works: F.publicYes, possible: F.publicPossible, no: F.publicNo, unknown: F.publicUnknown }[a.direct] },
    ...(upnp.known ? [{ icon: upnp.on ? 'check_circle' : 'info', ok: upnp.on, text: upnp.on ? F.upnpOn : F.upnpOff }] : []),
    ...(a.meshTool ? [{ icon: 'hub', ok: false, text: fillText(F.meshYes, { name: a.meshTool }) }] : []),
  ]
})
</script>

<template>
  <div class="m-gremote">
    <MRemoteAccess :locale="locale" :state="state" :callbacks="callbacks" hide-reach />
    <MGroup class="m-gremote__facts" role="status">
      <MItem icon="lan" :title="R.checkTitle" :text="checking ? R.checking : ''">
        <template #trail><MButton variant="text" icon="refresh" :loading="rechecking" @click="runReach">{{ R.again }}</MButton></template>
      </MItem>
      <template v-if="!checking">
        <MItem v-for="f in facts" :key="f.text" :icon="f.icon" :title="f.text" :class="{ 'is-ok': f.ok, 'is-no': !f.ok }" />
      </template>
    </MGroup>
  </div>
</template>
