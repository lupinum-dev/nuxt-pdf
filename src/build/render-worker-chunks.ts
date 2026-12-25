// Nitro bundling of the render worker: its own chunk and its real URL.

import { realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { logger } from '@nuxt/kit'
import type { Nuxt } from '@nuxt/schema'
import type { Nitro, RollupConfig } from 'nitropack/types'
import { forwardSlashes } from '../runtime/shared/paths'

const WORKER_CHUNK = 'nuxt-pdf-render-worker'

/** The renamed hook of Nitro 3; the installed types are those of Nitro 2. */
interface Nitro3Hooks {
  hook(name: 'build:config', handler: (nitro: Nitro, config: { rolldown?: RollupConfig, rollup?: RollupConfig }) => void): void
}

export function installRenderWorkerChunks(nuxt: Nuxt, runtimeSourceDir: string): void {
  // The render worker starts from the module that holds `worker-entry`
  // (internals/decisions.md, "Render worker"). Two Nitro behaviors need help:
  //
  // - Rollup would merge the engine into a route chunk, so the worker would
  //   also load Vue and the Nitro server. Group the Vue-free worker graph in
  //   one chunk.
  // - Nitro 2 replaces `import.meta.url` with a global that names the server
  //   entry. Give `worker-entry` its real URL back: its own chunk, the file on
  //   disk in development, or none when a production preset inlines dynamic
  //   imports (there is no separate chunk to start; PDFs render in-process).
  //
  // Nitro 3 (Nuxt 5) keeps `import.meta.url` as it is, so there only an inlined build needs a value. It
  // builds with Rolldown, where groups in `codeSplitting` take the place of `manualChunks`.
  const runtimeDir = realpathSync(runtimeSourceDir)
  const workerGraph = [
    'server/engine/',
    'server/render-limits.',
    'authoring.',
    'shared/errors.',
    'fonts.',
    // The Markdown parse (rich-text/markdown-parse.ts) and the mapping it uses.
    'rich-text/',
    'shared/describe-value.',
  ].map(path => forwardSlashes(`${runtimeDir}/${path}`))
  const inWorkerGraph = (id: string): boolean => {
    const path = forwardSlashes(id)
    return workerGraph.some(prefix => path.startsWith(prefix))
  }
  const workerEntry = forwardSlashes(`${runtimeDir}/server/engine/worker-entry.`)
  nuxt.hook('nitro:init', (nitro) => {
    const nitro3 = nitro.meta.majorVersion > 2
    const configure = (config: RollupConfig) => {
      const output = Array.isArray(config.output) ? config.output[0] : config.output
      if (!output) return
      // Rolldown's name for inlined dynamic imports is `codeSplitting: false`.
      const inlined = output.inlineDynamicImports === true || output.codeSplitting === false
      if (inlined && !nuxt.options.dev) {
        logger.warn(
          'nuxt-pdf: this Nitro preset bundles the server into one file, so PDFs render in-process. '
          + 'The render deadline is then checked between engine stages and once per page, and cannot stop one long layout step.',
        )
      }
      if (output.codeSplitting) {
        // Nitro groups modules by npm package; a higher priority takes ours first.
        const group = { name: WORKER_CHUNK, priority: 1, test: inWorkerGraph }
        output.codeSplitting.groups = [group, ...output.codeSplitting.groups ?? []]
      }
      else if (!inlined) {
        const previous = output.manualChunks
        type ManualChunk = Extract<typeof previous, (...args: never[]) => unknown>
        output.manualChunks = (id: string, meta: Parameters<ManualChunk>[1]) => {
          if (inWorkerGraph(id)) return WORKER_CHUNK
          return typeof previous === 'function' ? previous(id, meta) : undefined
        }
      }
      // Nitro's replace plugin rewrites `import.meta` in `transform` and
      // again in `renderChunk`, so the separate chunk gets its URL back at
      // `renderChunk` (this plugin runs after Nitro's). An inlined build has
      // no separate chunk: the module gets a fixed value at `transform`.
      const plugins = Array.isArray(config.plugins) ? config.plugins : []
      config.plugins = [...plugins, {
        name: 'nuxt-pdf:render-worker-url',
        transform(code: string, id: string) {
          if (!inlined || !forwardSlashes(id).startsWith(workerEntry)) return null
          const url = nuxt.options.dev ? JSON.stringify(pathToFileURL(id).href) : 'undefined'
          return { code: code.replaceAll(nitro3 ? 'import.meta.url' : 'globalThis._importMeta_.url', url), map: null }
        },
        renderChunk(code: string, chunk: { name: string }) {
          if (inlined || chunk.name !== WORKER_CHUNK) return null
          return { code: code.replaceAll('globalThis._importMeta_.url', 'import.meta.url'), map: null }
        },
      }]
    }
    if (nitro3) {
      (nitro.hooks as unknown as Nitro3Hooks).hook('build:config', (_nitro, config) => {
        const bundler = config.rolldown ?? config.rollup
        if (bundler) configure(bundler)
      })
    }
    else {
      nitro.hooks.hook('rollup:before', (_nitro, config) => configure(config))
    }
  })
}
