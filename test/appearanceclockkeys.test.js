import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { compileScript, parse } from '@vue/compiler-sfc'
import { createRenderer, h, markRaw, nextTick } from 'vue'
import { appearanceTexts } from '../src/vue/appearanceTexts.js'

const source = new URL('../src/vue/MAppearance.vue', import.meta.url)
const { descriptor } = parse(readFileSync(source, 'utf8'), { filename: 'MAppearance.vue' })
const code = compileScript(descriptor, { id: 'appearance-clock-keys', inlineTemplate: true }).content
  .replace(/^import (\w+) from '\.\/\w+\.vue'$/gm, 'const $1 = () => null')
  .replace("import { useAppearance } from './useAppearance.js'", `
import { inject, reactive } from 'vue'
import { normalize } from '../appearance/appearance.js'
const useAppearance = () => {
  const state = reactive(normalize({ overview: 'dock', background: 'solid', clockFace: inject('initialFace') }))
  return { state, set: patch => Object.assign(state, patch) }
}`)
  .replace(/from ['"]([^'"]+)['"]/g, (_, id) => `from ${JSON.stringify(id === 'vue' ? import.meta.resolve(id) : new URL(id, source).href)}`)
const { default: MAppearance } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'))

function mount(t, initialFace = 'default') {
  globalThis.document = { documentElement: { dataset: {} } }
  globalThis.window = { innerWidth: 1100, addEventListener() {}, removeEventListener() {} }
  let active = null
  const node = (tag) => markRaw({
    tag, props: {}, children: [], parentElement: null,
    focus() { active = this },
    querySelectorAll(selector) { return this.children.filter(n => n.props.class?.split(' ').includes(selector.slice(1))) },
  })
  const remove = (child) => {
    const siblings = child.parentElement?.children
    if (siblings) siblings.splice(siblings.indexOf(child), 1)
    child.parentElement = null
  }
  const { createApp } = createRenderer({
    createElement: node, createText: () => node('#text'), createComment: () => node('#comment'),
    setText() {}, setElementText() {},
    parentNode: n => n.parentElement,
    nextSibling: n => n.parentElement?.children[n.parentElement.children.indexOf(n) + 1] ?? null,
    patchProp(n, key, _, value) { n.props[key] = value },
    insert(child, parent, anchor) {
      remove(child)
      parent.children.splice(anchor ? parent.children.indexOf(anchor) : parent.children.length, 0, child)
      child.parentElement = parent
    },
    remove,
  })
  const root = node('root')
  const app = createApp({ render: () => h(MAppearance, { part: 'home', compact: true, locale: 'ko' }) })
  t.after(() => { app.unmount(); delete globalThis.window; delete globalThis.document })
  app.provide('initialFace', initialFace)
  app.mount(root)
  const findClockFaces = (n) => (n.props.class === 'm-ap__faces' ? n : n.children.map(findClockFaces).find(Boolean))
  const radios = findClockFaces(root).children.filter(n => n.props.role === 'radio')
  const selected = () => radios.findIndex(n => n.props['aria-checked'] === true)
  const focused = () => radios.indexOf(active)
  const press = async (key, modifiers = {}) => {
    const event = { key, ...modifiers, currentTarget: active, defaultPrevented: false, preventDefault() { this.defaultPrevented = true } }
    active.props.onKeydown?.(event)
    await nextTick()
    return event.defaultPrevented
  }
  radios.find(n => n.props.tabindex === 0).focus()
  return { radios, selected, focused, press }
}

test('arrow keys move focus and select a clock face, with one tab stop and wraparound', async (t) => {
  const { radios, selected, focused, press } = mount(t)
  assert.equal(await press('ArrowRight'), true, 'navigation consumes the arrow key')
  assert.equal(focused(), 1)
  assert.equal(selected(), 1)
  assert.deepEqual(radios.filter(n => n.props.tabindex === 0), [radios[1]])
  await press('ArrowLeft')
  await press('ArrowUp')
  assert.equal(focused(), radios.length - 1)
  assert.equal(selected(), radios.length - 1)
  await press('ArrowDown')
  assert.equal(focused(), 0)
  assert.equal(selected(), 0)
})

test('the clock-face group does not intercept Tab and still accepts click selection', async (t) => {
  const { radios, selected, focused, press } = mount(t)
  assert.equal(await press('Tab'), false)
  assert.equal(focused(), 0)
  assert.equal(selected(), 0)
  radios[2].props.onClick()
  await nextTick()
  assert.equal(selected(), 2)
})

test('the saved face is the only tab stop and previews are hidden from screen readers', (t) => {
  const { radios, selected, focused } = mount(t, 'analog')
  const analog = radios.find(n => n.props['aria-label'] === appearanceTexts('ko').faceAnalog)
  assert.ok(analog)
  assert.deepEqual(radios.filter(n => n.props.tabindex === 0), [analog])
  assert.equal(radios[selected()], analog)
  assert.equal(radios[focused()], analog)
  for (const radio of radios) {
    assert.ok(radio.props['aria-label'])
    assert.equal(radio.querySelectorAll('.m-ap__facepreview')[0].props['aria-hidden'], 'true')
  }
})

test('the clock-face group leaves Alt, Ctrl and Meta arrow shortcuts available', async (t) => {
  const { selected, focused, press } = mount(t)
  for (const modifier of ['altKey', 'ctrlKey', 'metaKey']) {
    assert.equal(await press('ArrowLeft', { [modifier]: true }), false)
    assert.equal(focused(), 0)
    assert.equal(selected(), 0)
  }
})
