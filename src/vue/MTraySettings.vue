<script setup>
import { computed } from 'vue'
import { traySettingsTexts } from '../tray/traySettingsTexts.js'
import MTrayThumb from './MTrayThumb.vue'
import MTrayLayoutEditor from './MTrayLayoutEditor.vue'
import { TRAY_DENSITIES, normalizePrefs, singleClickWaits } from '../tray/trayPrefs.js'

// 个性化 > the tray icon: which of the three menus the right click opens, what a click and a double click do (the Panel's main window, one of the menus, or nothing), and a switch back to the
// system's own menu. v-model is the record of src/tray/trayPrefs.js; the host saves it (src-tauri/src/tray_prefs.rs) and reads it when the icon is clicked.
const props = defineProps({ modelValue: { type: Object, default: () => ({}) }, locale: { type: String, default: 'zh' }, rtss: { type: Boolean, default: false } })
// `layout` carries the tiles and sliders of the quick panel ({ tiles, sliders }, null = the default): the host keeps them apart from the rest of the record, so a stale page never overwrites an edit made in the menu
const emit = defineEmits(['update:modelValue', 'layout'])

const t = computed(() => traySettingsTexts(props.locale))
const prefs = computed(() => normalizePrefs(props.modelValue))
const set = (key, value) => emit('update:modelValue', { ...prefs.value, [key]: value })
const waits = computed(() => singleClickWaits(prefs.value))
// what the editor needs of a state: the language, whether RTSS is there, and a connected host (every tile is offered, none greyed)
const editorState = computed(() => ({ locale: props.locale, connection: 'connected', rtss: props.rtss, vdd: { active: false, cooldown: false }, toggles: {}, update: null }))
const MENUS = ['v1', 'v2', 'v3']
const CLICKS = ['panel', 'v1', 'v2', 'v3', 'none']
</script>

<template>
  <div class="m-trayset">
    <section class="m-trayset__group" role="radiogroup" :aria-label="t.right">
      <div><div class="m-trayset__title">{{ t.right }}</div></div>
      <div class="m-trayset__choices">
        <button v-for="k in MENUS" :key="k" class="m-trayset__choice" :class="{ 'is-on': prefs.right === k }" type="button" role="radio" :aria-checked="prefs.right === k" @click="set('right', k)">
          <span class="m-trayset__thumb"><MTrayThumb :kind="k" /></span><span>{{ t.names[k] }}<small>{{ t.descs[k] }}</small></span>
        </button>
      </div>
    </section>
    <section class="m-trayset__group" role="radiogroup" :aria-label="t.click">
      <div><div class="m-trayset__title">{{ t.click }}</div><div class="m-trayset__hint">{{ t.clickHint }}</div></div>
      <div class="m-trayset__choices">
        <button v-for="k in CLICKS" :key="k" class="m-trayset__choice" :class="{ 'is-on': prefs.click === k }" type="button" role="radio" :aria-checked="prefs.click === k" @click="set('click', k)">
          <span class="m-trayset__thumb"><MTrayThumb :kind="k" /></span><span>{{ t.names[k] }}</span>
        </button>
      </div>
    </section>
    <section class="m-trayset__group" role="radiogroup" :aria-label="t.double">
      <div><div class="m-trayset__title">{{ t.double }}</div><div class="m-trayset__hint">{{ t.doubleHint }}<template v-if="waits"> {{ t.wait }}</template></div></div>
      <div class="m-trayset__choices">
        <button v-for="k in ['none', 'panel', 'v1', 'v2', 'v3']" :key="k" class="m-trayset__choice" :class="{ 'is-on': prefs.double === k }" type="button" role="radio" :aria-checked="prefs.double === k" @click="set('double', k)">
          <span class="m-trayset__thumb"><MTrayThumb :kind="k" /></span><span>{{ t.names[k] }}</span>
        </button>
      </div>
    </section>
    <section class="m-trayset__group" role="radiogroup" :aria-label="t.density" data-group="density">
      <div><div class="m-trayset__title">{{ t.density }}</div><div class="m-trayset__hint">{{ t.densityHint }}</div></div>
      <div class="m-trayset__choices m-trayset__choices--plain">
        <button v-for="k in TRAY_DENSITIES" :key="k" class="m-trayset__choice is-plain" :class="{ 'is-on': prefs.density === k }" type="button" role="radio" :aria-checked="prefs.density === k" @click="set('density', k)">
          <span>{{ t.densities[k] }}<small>{{ t.densityDescs[k] }}</small></span>
        </button>
      </div>
    </section>
    <section class="m-trayset__group" data-group="sliders">
      <div><div class="m-trayset__title">{{ t.sliders }}</div><div class="m-trayset__hint">{{ t.slidersHint }}</div></div>
      <MTrayLayoutEditor only="sliders" :layout="prefs" :state="editorState" @update:layout="emit('layout', $event)" />
    </section>
    <section class="m-trayset__group" data-group="tiles">
      <div><div class="m-trayset__title">{{ t.layout }}</div><div class="m-trayset__hint">{{ t.tilesHint }}</div></div>
      <MTrayLayoutEditor only="tiles" :layout="prefs" :state="editorState" @update:layout="emit('layout', $event)" />
    </section>
    <button class="m-trayset__switch" type="button" role="switch" :aria-checked="prefs.forceNative" @click="set('forceNative', !prefs.forceNative)">
      <span><span class="m-trayset__title">{{ t.native }}</span><span class="m-trayset__hint" style="display:block">{{ t.nativeHint }}</span></span>
      <span class="m-tray__switch" :class="{ 'is-on': prefs.forceNative }" aria-hidden="true"><i /></span>
    </button>
  </div>
</template>
