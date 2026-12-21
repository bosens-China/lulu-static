<script setup lang="ts">
import CardBasicDemo from '@lulu/components/card/demos/card-basic.vue'
import CardHoverableBorderlessDemo from '@lulu/components/card/demos/hoverable-borderless.vue'
import CardCoverLinkDemo from '@lulu/components/card/demos/card-cover-link.vue'
import ContainerSizesDemo from '@lulu/components/container/demos/container-sizes.vue'
import ContainerPaddingDemo from '@lulu/components/container/demos/container-padding.vue'
import GridResponsiveDemo from '@lulu/components/grid/demos/grid-responsive.vue'
import GridAutofitDemo from '@lulu/components/grid/demos/grid-autofit.vue'
import DividerBasicDemo from '@lulu/components/divider/demos/divider-basic.vue'
import ScrollbarBasicDemo from '@lulu/components/scrollbar/demos/scrollbar-basic.vue'
import ScrollbarHorizontalDemo from '@lulu/components/scrollbar/demos/scrollbar-horizontal.vue'
import LayoutShellDemo from '@lulu/components/layout/demos/layout-shell.vue'
import SpaceDirectionsDemo from '@lulu/components/space/demos/space-directions.vue'
import SpaceConfigCascadeDemo from '@lulu/components/space/demos/space-config-cascade.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <ContainerSizesDemo v-if="slug === 'lu-container' && demoId === 'container-sizes'" />
    <ContainerPaddingDemo v-else-if="slug === 'lu-container' && demoId === 'container-padding'" />
    <GridResponsiveDemo v-else-if="slug === 'lu-grid' && demoId === 'grid-responsive'" />
    <GridAutofitDemo v-else-if="slug === 'lu-grid' && demoId === 'grid-autofit'" />
    <CardBasicDemo v-else-if="slug === 'lu-card' && demoId === 'card-basic'" />
    <CardHoverableBorderlessDemo v-else-if="slug === 'lu-card' && demoId === 'hoverable-borderless'" />
    <CardCoverLinkDemo v-else-if="slug === 'lu-card' && demoId === 'card-cover-link'" />
    <DividerBasicDemo v-else-if="slug === 'lu-divider' && demoId === 'divider-basic'" />
    <ScrollbarBasicDemo v-else-if="slug === 'lu-scrollbar' && demoId === 'scrollbar-basic'" />
    <ScrollbarHorizontalDemo v-else-if="slug === 'lu-scrollbar' && demoId === 'scrollbar-horizontal'" />
    <LayoutShellDemo v-else-if="slug === 'lu-layout' && demoId === 'layout-shell'" />
    <SpaceDirectionsDemo v-else-if="slug === 'lu-space' && demoId === 'space-directions'" />
    <SpaceConfigCascadeDemo v-else-if="slug === 'lu-space' && demoId === 'space-config-cascade'" />
  </div>
</template>
