<script setup lang="ts">
import BreadcrumbBasicDemo from '@lulu/components/breadcrumb/demos/breadcrumb-basic.vue'
import TabLineDisabledDemo from '@lulu/components/tab/demos/line-disabled.vue'
import TabCardPillDemo from '@lulu/components/tab/demos/card-pill.vue'
import PaginationInteractiveDemo from '@lulu/components/pagination/demos/pagination-interactive.vue'
import CommandPaletteDemo from '@lulu/components/command/demos/palette.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <BreadcrumbBasicDemo v-if="slug === 'lu-breadcrumb' && demoId === 'breadcrumb-basic'" />
    <TabLineDisabledDemo v-else-if="slug === 'lu-tab' && demoId === 'line-disabled'" />
    <TabCardPillDemo v-else-if="slug === 'lu-tab' && demoId === 'card-pill'" />
    <PaginationInteractiveDemo v-else-if="slug === 'lu-pagination' && demoId === 'pagination-interactive'" />
    <CommandPaletteDemo v-else-if="slug === 'lu-command' && demoId === 'palette'" />
  </div>
</template>
