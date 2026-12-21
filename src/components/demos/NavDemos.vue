<script setup lang="ts">
import BreadcrumbBasicDemo from '@lulu/components/breadcrumb/demos/breadcrumb-basic.vue'
import MenuVerticalDemo from '@lulu/components/menu/demos/menu-vertical.vue'
import MenuHorizontalDemo from '@lulu/components/menu/demos/menu-horizontal.vue'
import TabLineDisabledDemo from '@lulu/components/tab/demos/line-disabled.vue'
import TabCardPillDemo from '@lulu/components/tab/demos/card-pill.vue'
import PaginationInteractiveDemo from '@lulu/components/pagination/demos/pagination-interactive.vue'
import CommandPaletteDemo from '@lulu/components/command/demos/palette.vue'
import TocBasicDemo from '@lulu/components/toc/demos/toc-basic.vue'
import PagerBasicDemo from '@lulu/components/pager/demos/pager-basic.vue'
import PagerEdgeDemo from '@lulu/components/pager/demos/pager-edge.vue'
import BackTopBasicDemo from '@lulu/components/back-top/demos/back-top-basic.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <BreadcrumbBasicDemo v-if="slug === 'lu-breadcrumb' && demoId === 'breadcrumb-basic'" />
    <MenuVerticalDemo v-else-if="slug === 'lu-menu' && demoId === 'menu-vertical'" />
    <MenuHorizontalDemo v-else-if="slug === 'lu-menu' && demoId === 'menu-horizontal'" />
    <TabLineDisabledDemo v-else-if="slug === 'lu-tab' && demoId === 'line-disabled'" />
    <TabCardPillDemo v-else-if="slug === 'lu-tab' && demoId === 'card-pill'" />
    <PaginationInteractiveDemo v-else-if="slug === 'lu-pagination' && demoId === 'pagination-interactive'" />
    <CommandPaletteDemo v-else-if="slug === 'lu-command' && demoId === 'palette'" />
    <TocBasicDemo v-else-if="slug === 'lu-toc' && demoId === 'toc-basic'" />
    <PagerBasicDemo v-else-if="slug === 'lu-pager' && demoId === 'pager-basic'" />
    <PagerEdgeDemo v-else-if="slug === 'lu-pager' && demoId === 'pager-edge'" />
    <BackTopBasicDemo v-else-if="slug === 'lu-back-top' && demoId === 'back-top-basic'" />
  </div>
</template>
