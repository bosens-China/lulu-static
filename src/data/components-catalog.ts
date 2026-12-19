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

export const QUICK_START_SNIPPET = `<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuDrawer from '@vue-static-template/lulu/LuDrawer.vue'
</script>

<template>
  <LuButton variant="primary" icon="zap">零 VDOM 按钮</LuButton>
  <LuDrawer title="外观设置" placement="right" trigger-icon="palette">
    <p>全站组件均由 --ui-* CSS 变量驱动，明暗主题实时联动。</p>
  </LuDrawer>
</template>`
