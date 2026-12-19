import {
  CATEGORY_ORDER,
  loadAllComponentMetas,
  type ComponentCategory,
  type ComponentMeta,
} from '../utils/markdown-docs'

export { CATEGORY_ORDER }
export type { ComponentCategory, ComponentMeta }
export type ComponentDocItem = ComponentMeta

export const COMPONENTS_CATALOG: readonly ComponentMeta[] = loadAllComponentMetas()

export const VITE_CONFIG_SNIPPET = `import { defineConfig } from 'vite'
import { vueStatic } from 'vite-plugin-vue-static'

export default defineConfig({
  plugins: [
    vueStatic({
      cleanUrls: false,
      hash: 'external',
    }),
  ],
})`

export const QUICK_START_SNIPPET = `<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuDrawer from '@vue-static-template/lulu/LuDrawer.vue'
</script>

<template>
  <LuButton variant="primary" icon="zap">零 VDOM 按钮</LuButton>
  <LuDrawer title="外观设置" trigger-icon="palette">
    <p>全站由 --ui-* 变量驱动，明暗主题实时联动。</p>
  </LuDrawer>
</template>`
