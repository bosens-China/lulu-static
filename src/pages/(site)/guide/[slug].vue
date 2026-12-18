<script setup lang="ts">
import GuideArticle from '@/components/GuideArticle.vue'
import type { GuideMeta } from '@/utils/guide-docs'
import type { TocItem } from '@/utils/markdown-docs'

const { doc, html, toc = [], prevHref, prevTitle, nextHref, nextTitle } = defineProps<{
  doc: GuideMeta
  html: string
  toc?: readonly TocItem[]
  prevHref: string
  prevTitle: string
  nextHref: string
  nextTitle: string
}>()
</script>

<template>
  <GuideArticle
    :doc="doc"
    :html="html"
    :toc="toc"
    :prev-href="prevHref"
    :prev-title="prevTitle"
    :next-href="nextHref"
    :next-title="nextTitle"
  />
</template>
