<script setup lang="ts">
import LuCommand from '@vue-static-template/lulu/LuCommand.vue'

const { rootPrefix = './' } = defineProps<{
  rootPrefix?: string
}>()

const indexUrl = `${rootPrefix}command-index.json`
</script>

<template>
  <LuCommand
    :index-url="indexUrl"
    :href-prefix="rootPrefix"
    placeholder="搜索指南或组件名称（如：快速上手、主题、Button、表格）..."
    trigger-label="搜索文档与组件..."
    shortcut-key="K"
    empty-text="未找到匹配的指南或组件，可尝试搜索 快速上手、暗黑模式、Button 或表格"
  />
</template>
