<script setup lang="ts">
import TableFusedPaginationDemo from '@lulu/components/table/demos/fused-pagination.vue'
import TableLoadingEmptyDemo from '@lulu/components/table/demos/loading-empty.vue'
import StatisticBasicDemo from '@lulu/components/statistic/demos/statistic-basic.vue'
import StatisticVariantsDemo from '@lulu/components/statistic/demos/statistic-variants.vue'
import StatisticPlainDemo from '@lulu/components/statistic/demos/statistic-plain.vue'
import CarouselBasicDemo from '@lulu/components/carousel/demos/carousel-basic.vue'
import CarouselMultiDemo from '@lulu/components/carousel/demos/carousel-multi.vue'
import MarqueeBasicDemo from '@lulu/components/marquee/demos/marquee-basic.vue'
import MarqueeCustomDemo from '@lulu/components/marquee/demos/marquee-custom.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <TableFusedPaginationDemo v-if="slug === 'lu-table' && demoId === 'fused-pagination'" />
    <TableLoadingEmptyDemo v-else-if="slug === 'lu-table' && demoId === 'loading-empty'" />
    <StatisticBasicDemo v-else-if="slug === 'lu-statistic' && demoId === 'statistic-basic'" />
    <StatisticVariantsDemo v-else-if="slug === 'lu-statistic' && demoId === 'statistic-variants'" />
    <StatisticPlainDemo v-else-if="slug === 'lu-statistic' && demoId === 'statistic-plain'" />
    <CarouselBasicDemo v-else-if="slug === 'lu-carousel' && demoId === 'carousel-basic'" />
    <CarouselMultiDemo v-else-if="slug === 'lu-carousel' && demoId === 'carousel-multi'" />
    <MarqueeBasicDemo v-else-if="slug === 'lu-marquee' && demoId === 'marquee-basic'" />
    <MarqueeCustomDemo v-else-if="slug === 'lu-marquee' && demoId === 'marquee-custom'" />
  </div>
</template>
