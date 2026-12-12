import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Both Vite builds consume the same locale registry. Tests and dev servers
// keep its synchronous tables, production loads one chunk per language.
export function localeChunks(uiDir) {
  const ui = resolve(uiDir, 'src').replaceAll('\\', '/') + '/'
  const registry = ui + 'locale/texts/index.js'
  const runtime = ui + 'locale/packs.js'
  const packPrefix = 'virtual:foundation-locale/'
  return {
    name: 'foundation-locale-chunks',
    apply: 'build',
    enforce: 'pre',
    resolveId(id) {
      if (id.startsWith(packPrefix)) return '\0' + id
    },
    async load(id) {
      const pack = id.startsWith('\0' + packPrefix)
      if (!pack && id.replaceAll('\\', '/') !== registry) return
      const { TEXT_CODES, TEXT_MODULES, LANGUAGE_KEYWORDS } = await import(pathToFileURL(registry).href)
      if (pack) {
        const code = id.slice(packPrefix.length + 1)
        if (!TEXT_CODES.includes(code)) this.error('Unknown foundation-ui locale ' + code)
        return TEXT_MODULES.map((name) =>
          `export { default as ${name} } from ${JSON.stringify(ui + 'locale/texts/' + code + '/' + name + '.js')}`
        ).join('\n')
      }
      const loaders = TEXT_CODES.map((code) => `${JSON.stringify(code)}: () => import(${JSON.stringify(packPrefix + code)})`)
      return `
        export * from './resolve.js'
        import { shallowReactive } from 'vue'
        import { createLocalePacks } from ${JSON.stringify(runtime)}
        export const LANGUAGE_KEYWORDS = ${JSON.stringify(LANGUAGE_KEYWORDS)}
        export const TEXT_CODES = ${JSON.stringify(TEXT_CODES)}
        export const TEXT_MODULES = ${JSON.stringify(TEXT_MODULES)}
        export const { PARTIALS, loadLocale, partialFor, textTable } = createLocalePacks({${loaders.join(',\n')}}, shallowReactive({}))
      `
    },
  }
}
