import path from 'node:path'
import { defineConfig } from 'vite'
import { vueStatic } from 'vite-plugin-vue-static'

export default defineConfig(() => {
  return {
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, 'src'),
        '@lulu': path.resolve(import.meta.dirname, 'packages/lulu/src'),
      },
    },
    plugins: [
      vueStatic({
        cleanUrls: false,
        hash: 'external',
        site: 'https://bosens-china.github.io/lulu-static',
        metaDefaults: {
          lang: 'zh-CN',
        },
        strictProps: true,
        strictStatic: ['minimal-button'],
        imageDimensions: true,
      }),
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  }
})
