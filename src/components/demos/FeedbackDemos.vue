<script setup lang="ts">
import AlertTonesDemo from '@lulu/components/alert/demos/tones.vue'
import TipsPlacementsDemo from '@lulu/components/tips/demos/tips-placements.vue'
import LightTipDeclarativeDemo from '@lulu/components/light-tip/demos/declarative.vue'
import LightTipComposableDemo from '@lulu/components/light-tip/demos/composable.vue'
import LoadingInlineDemo from '@lulu/components/loading/demos/inline.vue'
import LoadingOverlayDemo from '@lulu/components/loading/demos/overlay.vue'
import ProgressSemanticDemo from '@lulu/components/progress/demos/semantic.vue'
import ProgressCustomMaxDemo from '@lulu/components/progress/demos/custom-max.vue'
import EmptyStatesDemo from '@lulu/components/empty/demos/empty-states.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <AlertTonesDemo v-if="slug === 'lu-alert' && demoId === 'tones'" />
    <TipsPlacementsDemo v-else-if="slug === 'lu-tips' && demoId === 'tips-placements'" />
    <LightTipDeclarativeDemo v-else-if="slug === 'lu-light-tip' && demoId === 'declarative'" />
    <LightTipComposableDemo v-else-if="slug === 'lu-light-tip' && demoId === 'composable'" />
    <LoadingInlineDemo v-else-if="slug === 'lu-loading' && demoId === 'inline'" />
    <LoadingOverlayDemo v-else-if="slug === 'lu-loading' && demoId === 'overlay'" />
    <ProgressSemanticDemo v-else-if="slug === 'lu-progress' && demoId === 'semantic'" />
    <ProgressCustomMaxDemo v-else-if="slug === 'lu-progress' && demoId === 'custom-max'" />
    <EmptyStatesDemo v-else-if="slug === 'lu-empty' && demoId === 'empty-states'" />
  </div>
</template>
