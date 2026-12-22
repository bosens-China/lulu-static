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
        strictStatic: ['minimal-button'],
      }),
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  }
})
