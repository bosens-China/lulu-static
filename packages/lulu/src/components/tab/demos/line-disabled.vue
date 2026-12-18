<script setup lang="ts">
import LuTab from 'lulu-for-vuestatic/LuTab.vue'

const items = [
  { key: 'overview', label: '编译原理' },
  { key: 'bundle', label: '按需体积' },
  { key: 'theme', label: '双主题机制' },
  { key: 'legacy', label: '旧版兼容（禁用）', disabled: true },
]
</script>

<template>
  <LuTab :items="items" default-active="overview" variant="line">
    <template #panel1><p class="demo-copy">静态模板直接编译为原生 HTML，零 VDOM 差量开销。</p></template>
    <template #panel2><p class="demo-copy">按需导入单个组件时，未引用组件 0 字节进入构建产物。</p></template>
    <template #panel3><p class="demo-copy">全部样式通过 --ui-* CSS 变量驱动，Light / Dark 瞬时切换。</p></template>
  </LuTab>
</template>

<style scoped>
.demo-copy { margin: 0; font-size: 14px; line-height: 1.65; color: var(--ui-dark, #4c5161); }
</style>
