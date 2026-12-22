<script setup lang="ts">
import { href } from 'vite-plugin-vue-static'
import GuideArticle from '@/components/GuideArticle.vue'
import type { GuideMeta } from '@/utils/guide-docs'
import type { TocItem } from '@/utils/markdown-docs'

const {
  doc,
  html,
  toc = [],
  prevSlug = '',
  prevIsIndex = false,
  prevTitle = '',
  nextSlug = '',
  nextIsIndex = false,
  nextTitle = '',
} = defineProps<{
  doc: GuideMeta
  html: string
  toc?: readonly TocItem[]
  prevSlug?: string
  prevIsIndex?: boolean
  prevTitle?: string
  nextSlug?: string
  nextIsIndex?: boolean
  nextTitle?: string
}>()

const prevHref = prevSlug
  ? prevIsIndex
    ? href('/guide/')
    : href('/guide/[slug]', { slug: prevSlug })
  : ''
const nextHref = nextSlug
  ? nextIsIndex
    ? href('/guide/')
    : href('/guide/[slug]', { slug: nextSlug })
  : ''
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
