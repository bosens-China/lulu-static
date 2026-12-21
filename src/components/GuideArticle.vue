<script setup lang="ts">
import '@/styles/prose.css'
import LuToc from '@vue-static-template/lulu/LuToc.vue'
import LuPager from '@vue-static-template/lulu/LuPager.vue'
import type { LuPagerLink } from '@vue-static-template/lulu/types'
import type { GuideMeta } from '@/utils/guide-docs'
import type { TocItem } from '@/utils/markdown-docs'

const {
  doc,
  html,
  toc = [],
  prevHref = '',
  prevTitle = '',
  nextHref = '',
  nextTitle = '',
} = defineProps<{
  doc: GuideMeta
  html: string
  toc?: readonly TocItem[]
  prevHref?: string
  prevTitle?: string
  nextHref?: string
  nextTitle?: string
}>()

const prevLink: LuPagerLink | null = prevHref ? { title: prevTitle, href: prevHref } : null
const nextLink: LuPagerLink | null = nextHref ? { title: nextTitle, href: nextHref } : null
</script>

<template>
  <div class="guide-shell">
    <article class="guide-article">
      <header class="guide-head">
        <span class="guide-group-kicker">{{ doc.group }}</span>
        <h1 class="guide-title">{{ doc.title }}</h1>
        <p class="guide-summary">{{ doc.summary }}</p>
      </header>

      <div class="md-prose" v-html="html"></div>

      <div class="guide-pager-wrap">
        <LuPager
          :prev="prevLink"
          :next="nextLink"
          prev-label="上一篇"
          next-label="下一篇"
          aria-label="相邻指南导航"
        />
      </div>
    </article>

    <LuToc :items="toc" />
  </div>
</template>

<style scoped>
.guide-shell {
  display: flex;
  align-items: flex-start;
  gap: 40px;
  width: 100%;
  max-width: 1060px;
  min-width: 0;
}

.guide-article {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.guide-head {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
}

.guide-group-kicker {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-blue, #2a80eb);
  letter-spacing: 0.02em;
}

.guide-title {
  margin: 0;
  font-family: var(--ui-font-display);
  font-size: clamp(1.65rem, 2.8vw, 2.05rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--ui-heading, #1e2433);
}

.guide-summary {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--ui-gray, #767f90);
}

.guide-pager-wrap {
  padding-top: 24px;
  border-top: 1px solid var(--ui-light-border, #ededef);
}

@media (max-width: 1024px) {
  .guide-shell {
    flex-direction: column-reverse;
    gap: 18px;
  }
}
</style>
