<script setup lang="ts">
import DocToc from '@/components/DocToc.vue'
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

      <nav class="guide-pager" aria-label="相邻指南导航">
        <a v-if="prevHref" :href="prevHref" class="guide-pager-link">
          <span class="guide-pager-dir">← 上一篇</span>
          <span class="guide-pager-name">{{ prevTitle }}</span>
        </a>
        <span v-else></span>
        <a v-if="nextHref" :href="nextHref" class="guide-pager-link guide-pager-link--next">
          <span class="guide-pager-dir">下一篇 →</span>
          <span class="guide-pager-name">{{ nextTitle }}</span>
        </a>
      </nav>
    </article>

    <DocToc :items="toc" />
  </div>
</template>

<style>
@import '../styles/prose.css';
</style>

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

.guide-pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  padding-top: 24px;
  border-top: 1px solid var(--ui-light-border, #ededef);
}

.guide-pager-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px);
  background-color: var(--ui-white, #ffffff);
  text-decoration: none;
  transition: border-color var(--ui-animate-time, 0.2s) ease;

  &:hover {
    border-color: var(--ui-blue, #2a80eb);
  }
}

.guide-pager-link--next {
  text-align: right;
}

.guide-pager-dir {
  font-size: 12px;
  color: var(--ui-gray, #767f90);
}

.guide-pager-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-heading, #1e2433);
}

@media (max-width: 640px) {
  .guide-pager {
    grid-template-columns: 1fr;
  }
}
</style>
