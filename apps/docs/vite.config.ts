/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import type { Plugin } from 'vite'
import { resolve, dirname } from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

/**
 * Custom Vite plugin: uses react-docgen-typescript to inject __docgenInfo
 * on every exported React component in packages/core/src.
 *
 * Skipped entirely when Vitest is running (process.env.VITEST is set).
 */
function reactDocgenPlugin(): Plugin {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let parser: any = null

  return {
    name: 'beast-ui:react-docgen',
    enforce: 'pre',
    buildStart() {
      // Skip in Vitest — it doesn't process core .tsx files anyway
      if (process.env.VITEST) return

      const _require = createRequire(import.meta.url)
      const rdt = _require('react-docgen-typescript')
      parser = rdt.withCustomConfig(
        resolve(__dirname, '../../packages/core/tsconfig.json'),
        {
          shouldExtractLiteralValuesFromEnum: true,
          shouldRemoveUndefinedFromOptional: true,
          propFilter: (prop: { parent?: { fileName?: string } }) => {
            if (prop.parent) {
              return !prop.parent.fileName?.includes('node_modules')
            }
            return true
          },
        },
      )
    },
    transform(code, id) {
      // Skip in Vitest or if parser failed to initialise
      if (process.env.VITEST || !parser) return null

      // Only process core package source files
      if (
        !id.includes('packages/core/src') ||
        !id.endsWith('.tsx') ||
        id.includes('.test.') ||
        id.includes('.stories.')
      ) {
        return null
      }

      try {
        const docs = parser.parse(id)
        if (!docs || docs.length === 0) return null

        const injections = docs
          .map((doc: { displayName: string; description: string; props: Record<string, unknown> }) => {
            const safe = JSON.stringify(doc)
            return `
try {
  if (typeof ${doc.displayName} !== 'undefined') {
    Object.defineProperty(${doc.displayName}, '__docgenInfo', {
      value: ${safe},
      writable: false,
      enumerable: false,
      configurable: true,
    });
  }
} catch (_) {}
`
          })
          .join('')

        return { code: code + injections, map: null }
      } catch {
        return null
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    { 
      enforce: 'pre', 
      ...mdx({ 
        providerImportSource: '@mdx-js/react',
        jsxImportSource: 'react'
      }) 
    } as any,
    react({ include: /\.(jsx|tsx|mdx)$/ }) as any,
    reactDocgenPlugin(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
  },
})

