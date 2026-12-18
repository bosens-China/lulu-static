<script setup lang="ts">
import TableFusedPaginationDemo from '@lulu/components/table/demos/fused-pagination.vue'
import TableLoadingEmptyDemo from '@lulu/components/table/demos/loading-empty.vue'
import CollapseVariantsDemo from '@lulu/components/collapse/demos/collapse-variants.vue'
import CodeBlockHighlightDemo from '@lulu/components/code-block/demos/highlight.vue'

const { slug, demoId, code = '', highlightedHtml = '' } = defineProps<{
  slug: string
  demoId: string
  code?: string
  highlightedHtml?: string
}>()
</script>

<template>
  <div class="demo-host">
    <TableFusedPaginationDemo v-if="slug === 'lu-table' && demoId === 'fused-pagination'" />
    <TableLoadingEmptyDemo v-else-if="slug === 'lu-table' && demoId === 'loading-empty'" />
    <CollapseVariantsDemo v-else-if="slug === 'lu-collapse' && demoId === 'collapse-variants'" />
    <CodeBlockHighlightDemo
      v-else-if="slug === 'lu-code-block' && demoId === 'highlight'"
      :code="code"
      :highlighted-html="highlightedHtml"
    />
  </div>
</template>
