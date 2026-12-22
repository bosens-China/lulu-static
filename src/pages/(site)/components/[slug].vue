<script setup lang="ts">
import '@/styles/prose.css'
import { href } from 'vite-plugin-vue-static'
import LuDemoBlock from '@vue-static-template/lulu/LuDemoBlock.vue'
import LuToc from '@vue-static-template/lulu/LuToc.vue'
import LuPager from '@vue-static-template/lulu/LuPager.vue'
import type { LuPagerLink } from '@vue-static-template/lulu/types'
import ImportBar from '@/components/ImportBar.vue'
import BasicDemos from '@/components/demos/BasicDemos.vue'
import LayoutDemos from '@/components/demos/LayoutDemos.vue'
import NavDemos from '@/components/demos/NavDemos.vue'
import FormDemos from '@/components/demos/FormDemos.vue'
import ContentDemos from '@/components/demos/ContentDemos.vue'
import OverlayDemos from '@/components/demos/OverlayDemos.vue'
import FeedbackDemos from '@/components/demos/FeedbackDemos.vue'
import DataDemos from '@/components/demos/DataDemos.vue'
import type { ComponentMeta, DocSectionBlock, TocItem } from '@/utils/markdown-docs'

const { doc, sections, toc = [], prevSlug, prevName, nextSlug, nextName } = defineProps<{
  doc: ComponentMeta
  sections: readonly DocSectionBlock[]
  toc?: readonly TocItem[]
  prevSlug: string
  prevName: string
  nextSlug: string
  nextName: string
}>()

const prevLink: LuPagerLink | null = prevSlug
  ? { title: prevName, href: href('/components/[slug]', { slug: prevSlug }) }
  : null
const nextLink: LuPagerLink | null = nextSlug
  ? { title: nextName, href: href('/components/[slug]', { slug: nextSlug }) }
  : null
</script>

<template>
  <div class="doc-shell">
    <article class="doc-article">
      <header class="doc-head">
        <span class="doc-kicker">{{ doc.category }}</span>
        <div class="doc-title-row">
          <h1 class="doc-title">{{ doc.name }} <span class="doc-title-zh">{{ doc.title }}</span></h1>
        </div>
        <p class="doc-summary">{{ doc.summary }}</p>
        <ImportBar :name="doc.name" :import-path="doc.importPath" />
      </header>

      <div class="doc-body">
        <template v-for="(block, idx) in sections">
          <div v-if="block.kind === 'markdown'" :key="`md-${idx}`" class="md-prose" v-html="block.html"></div>
          <LuDemoBlock
            v-else
            :key="`demo-${block.demoId}-${idx}`"
            :anchor-id="block.anchorId"
            :title="block.title"
            :description="block.description"
            :code="block.code"
            :highlighted-html="block.highlightedHtml"
            lang="vue"
          >
            <BasicDemos v-if="doc.category === '基础'" :slug="doc.slug" :demo-id="block.demoId" />
            <LayoutDemos v-else-if="doc.category === '布局'" :slug="doc.slug" :demo-id="block.demoId" />
            <NavDemos v-else-if="doc.category === '导航'" :slug="doc.slug" :demo-id="block.demoId" />
            <FormDemos v-else-if="doc.category === '表单'" :slug="doc.slug" :demo-id="block.demoId" />
            <ContentDemos
              v-else-if="doc.category === '内容与文档'"
              :slug="doc.slug"
              :demo-id="block.demoId"
              :code="block.code"
              :highlighted-html="block.highlightedHtml"
            />
            <OverlayDemos v-else-if="doc.category === '浮层'" :slug="doc.slug" :demo-id="block.demoId" />
            <FeedbackDemos v-else-if="doc.category === '反馈'" :slug="doc.slug" :demo-id="block.demoId" />
            <DataDemos v-else :slug="doc.slug" :demo-id="block.demoId" />
          </LuDemoBlock>
        </template>
      </div>

      <div class="doc-pager-wrap">
        <LuPager
          :prev="prevLink"
          :next="nextLink"
          prev-label="上一个组件"
          next-label="下一个组件"
          aria-label="相邻组件导航"
        />
      </div>
    </article>

    <LuToc :items="toc" />
  </div>
</template>

<style scoped>
.doc-shell {
  display: flex;
  align-items: flex-start;
  gap: 40px;
  width: 100%;
  max-width: 1060px;
  min-width: 0;
}

.doc-article {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.doc-head {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
}

.doc-kicker {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-blue, #2a80eb);
  letter-spacing: 0.02em;
}

.doc-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.doc-title {
  margin: 0;
  font-family: var(--ui-font-display);
  font-size: clamp(1.6rem, 2.6vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ui-heading, #1e2433);
}

.doc-title-zh {
  font-weight: 500;
  color: var(--ui-gray, #767f90);
  font-size: 0.78em;
}

.doc-summary {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--ui-gray, #767f90);
}

.doc-body {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}

.doc-pager-wrap {
  padding-top: 24px;
  border-top: 1px solid var(--ui-light-border, #ededef);
}

@media (max-width: 1024px) {
  .doc-shell {
    flex-direction: column-reverse;
    gap: 18px;
  }
}
</style>
