<script setup lang="ts">
import CodeBlockHighlightDemo from '@lulu/components/code-block/demos/highlight.vue'
import CodeBlockOptionsDemo from '@lulu/components/code-block/demos/options.vue'
import ProseBasicDemo from '@lulu/components/prose/demos/basic.vue'
import ProseInteractiveDemo from '@lulu/components/prose/demos/interactive.vue'
import ImageBasicDemo from '@lulu/components/image/demos/basic.vue'
import ImagePreviewDemo from '@lulu/components/image/demos/preview.vue'
import DemoBlockBasicDemo from '@lulu/components/demo-block/demos/basic.vue'
import DemoBlockCustomCodeDemo from '@lulu/components/demo-block/demos/custom-code.vue'
import StepsBasicDemo from '@lulu/components/steps/demos/steps-basic.vue'
import StepsHorizontalDemo from '@lulu/components/steps/demos/steps-horizontal.vue'
import StepsPlainDemo from '@lulu/components/steps/demos/steps-plain.vue'
import CompareBasicDemo from '@lulu/components/compare/demos/compare-basic.vue'
import CompareSlotsDemo from '@lulu/components/compare/demos/compare-slots.vue'
import TimelineBasicDemo from '@lulu/components/timeline/demos/timeline-basic.vue'
import TimelineCompactDemo from '@lulu/components/timeline/demos/timeline-compact.vue'
import TimelinePlainDemo from '@lulu/components/timeline/demos/timeline-plain.vue'
import CollapseVariantsDemo from '@lulu/components/collapse/demos/collapse-variants.vue'

const { slug, demoId, code = '', highlightedHtml = '' } = defineProps<{
  slug: string
  demoId: string
  code?: string
  highlightedHtml?: string
}>()
</script>

<template>
  <div class="demo-host">
    <CodeBlockHighlightDemo
      v-if="slug === 'lu-code-block' && demoId === 'highlight'"
      :code="code"
      :highlighted-html="highlightedHtml"
    />
    <CodeBlockOptionsDemo
      v-else-if="slug === 'lu-code-block' && demoId === 'options'"
      :code="code"
      :highlighted-html="highlightedHtml"
    />
    <ProseBasicDemo v-else-if="slug === 'lu-prose' && demoId === 'basic'" />
    <ProseInteractiveDemo v-else-if="slug === 'lu-prose' && demoId === 'interactive'" />
    <ImageBasicDemo v-else-if="slug === 'lu-image' && demoId === 'basic'" />
    <ImagePreviewDemo v-else-if="slug === 'lu-image' && demoId === 'preview'" />
    <DemoBlockBasicDemo v-else-if="slug === 'lu-demo-block' && demoId === 'basic'" />
    <DemoBlockCustomCodeDemo v-else-if="slug === 'lu-demo-block' && demoId === 'custom-code'" />
    <StepsBasicDemo v-else-if="slug === 'lu-steps' && demoId === 'steps-basic'" />
    <StepsHorizontalDemo v-else-if="slug === 'lu-steps' && demoId === 'steps-horizontal'" />
    <StepsPlainDemo v-else-if="slug === 'lu-steps' && demoId === 'steps-plain'" />
    <CompareBasicDemo v-else-if="slug === 'lu-compare' && demoId === 'compare-basic'" />
    <CompareSlotsDemo v-else-if="slug === 'lu-compare' && demoId === 'compare-slots'" />
    <TimelineBasicDemo v-else-if="slug === 'lu-timeline' && demoId === 'timeline-basic'" />
    <TimelineCompactDemo v-else-if="slug === 'lu-timeline' && demoId === 'timeline-compact'" />
    <TimelinePlainDemo v-else-if="slug === 'lu-timeline' && demoId === 'timeline-plain'" />
    <CollapseVariantsDemo v-else-if="slug === 'lu-collapse' && demoId === 'collapse-variants'" />
  </div>
</template>
