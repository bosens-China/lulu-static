import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/vue3-vite'
import vue from '@vitejs/plugin-vue'
import type { PluginOption } from 'vite'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(currentDir, '..')

const COMPONENT_FILE_ALIASES: Record<string, string> = {
  'LuDropdown.vue': 'drop/LuDrop.vue',
}

function toKebabComponentDir(vueFile: string): string {
  const base = vueFile.replace(/\.vue$/, '').replace(/^Lu/, '')
  return base.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

function stripVueStaticPlugins(plugins: PluginOption[] | undefined): PluginOption[] {
  if (!plugins) {
    return []
  }
  const result: PluginOption[] = []
  for (const item of plugins) {
    if (!item) {
      continue
    }
    if (Array.isArray(item)) {
      const nested = stripVueStaticPlugins(item)
      if (nested.length > 0) {
        result.push(nested)
      }
      continue
    }
    if (typeof item === 'object' && 'name' in item && typeof item.name === 'string') {
      if (item.name.includes('vue-static')) {
        continue
      }
    }
    result.push(item)
  }
  return result
}

const config: StorybookConfig = {
  stories: ['../packages/lulu/src/components/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  async viteFinal(viteConfig) {
    const cleanedPlugins = stripVueStaticPlugins(viteConfig.plugins)
    const hasVuePlugin = cleanedPlugins.some(
      (p) => p && typeof p === 'object' && 'name' in p && p.name === 'vite:vue',
    )
    if (!hasVuePlugin) {
      cleanedPlugins.unshift(vue())
    }
    viteConfig.plugins = cleanedPlugins
    viteConfig.resolve = viteConfig.resolve ?? {}
    viteConfig.resolve.alias = [
      {
        find: /^vite-plugin-vue-static(?:\/reactivity)?$/,
        replacement: 'vue',
      },
      {
        find: '@vue-static-template/lulu/tokens.css',
        replacement: path.resolve(rootDir, 'packages/lulu/src/tokens.css'),
      },
      {
        find: '@vue-static-template/lulu/types',
        replacement: path.resolve(rootDir, 'packages/lulu/src/types.ts'),
      },
      {
        find: /^@vue-static-template\/lulu\/composables\/(.+)$/,
        replacement: path.resolve(rootDir, 'packages/lulu/src/composables/$1'),
      },
      {
        find: /^@vue-static-template\/lulu\/utils\/(.+)$/,
        replacement: path.resolve(rootDir, 'packages/lulu/src/utils/$1'),
      },
      {
        find: /^@vue-static-template\/lulu\/(Lu[A-Za-z]+\.vue)$/,
        replacement: path.resolve(rootDir, 'packages/lulu/src/components/$1'),
        customResolver(source) {
          const fileName = path.basename(source)
          const aliased = COMPONENT_FILE_ALIASES[fileName]
          if (aliased) {
            return path.resolve(rootDir, 'packages/lulu/src/components', aliased)
          }
          const dir = toKebabComponentDir(fileName)
          return path.resolve(rootDir, 'packages/lulu/src/components', dir, fileName)
        },
      },
      {
        find: '@',
        replacement: path.resolve(rootDir, 'src'),
      },
    ]
    return viteConfig
  },
}

export default config
