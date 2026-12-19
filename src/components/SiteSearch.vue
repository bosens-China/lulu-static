<script setup lang="ts">
import LuCommand, { type LuCommandItem } from '@vue-static-template/lulu/LuCommand.vue'
import { COMPONENTS_CATALOG } from '@/data/components-catalog'
import { GUIDES_CATALOG } from '@/data/guide-catalog'

const { rootPrefix = './' } = defineProps<{
  rootPrefix?: string
}>()

const searchItems: LuCommandItem[] = [
  ...GUIDES_CATALOG.map((guide) => ({
    id: `guide-${guide.slug}`,
    title: guide.title,
    subtitle: guide.summary,
    group: '使用指南',
    href: `${rootPrefix}guide/${guide.href}`,
    keywords: `guide 指南 ${guide.slug} ${guide.title} ${guide.group}`,
  })),
  {
    id: 'overview-all',
    title: `组件总览（全部 ${COMPONENTS_CATALOG.length} 个组件）`,
    subtitle: '浏览全部可视化预览卡片与分类目录',
    group: '快速导航',
    href: `${rootPrefix}components/index.html`,
    keywords: 'all components overview 总览 全部 组件',
  },
  ...COMPONENTS_CATALOG.map((item) => ({
    id: item.slug,
    title: `${item.name} · ${item.title}`,
    subtitle: item.summary,
    group: item.category,
    href: `${rootPrefix}components/${item.slug}.html`,
    keywords: `${item.slug} ${item.name} ${item.title} ${item.category}`,
  })),
]
</script>

<template>
  <LuCommand
    :items="searchItems"
    placeholder="搜索指南或组件名称（如：快速上手、主题、Button、表格）..."
    trigger-label="搜索文档与组件..."
    shortcut-key="K"
    empty-text="未找到匹配的指南或组件，可尝试搜索 快速上手、暗黑模式、Button 或表格"
  />
</template>
