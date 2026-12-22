<script setup lang="ts">
import { definePageMeta, href, ref, useTemplateRef } from 'vite-plugin-vue-static'
import LuInput from '@vue-static-template/lulu/LuInput.vue'
import LuEmpty from '@vue-static-template/lulu/LuEmpty.vue'
import LuGrid from '@vue-static-template/lulu/LuGrid.vue'
import OverviewThumbA from '@/components/OverviewThumbA.vue'
import OverviewThumbB from '@/components/OverviewThumbB.vue'
import OverviewThumbC from '@/components/OverviewThumbC.vue'
import { CATEGORY_ORDER, COMPONENTS_CATALOG } from '@/data/components-catalog'

definePageMeta({
  title: '组件总览 — LuLu Static',
  description: '浏览全部 54 个 LuLu Static 零 VDOM 组件，按 8 个分类快速定位组件演示与 API 文档。',
  lang: 'zh-CN',
})

const NEW_THUMB_SLUGS = new Set([
  'lu-container',
  'lu-grid',
  'lu-menu',
  'lu-toc',
  'lu-pager',
  'lu-back-top',
  'lu-prose',
  'lu-image',
  'lu-demo-block',
  'lu-steps',
  'lu-compare',
  'lu-timeline',
  'lu-statistic',
  'lu-carousel',
  'lu-marquee',
])

const grouped = CATEGORY_ORDER.map((category) => ({
  category,
  items: COMPONENTS_CATALOG.filter((item) => item.category === category),
}))

const gridHost = useTemplateRef<HTMLElement>('overviewGrid')
const activeCategory = ref('全部')
const keyword = ref('')
const visibleCount = ref(COMPONENTS_CATALOG.length)

function applyFilters(cat: string, kw: string) {
  const host = gridHost.value
  if (!host) {
    return
  }
  const needle = kw.trim().toLowerCase()
  let count = 0
  host.querySelectorAll<HTMLAnchorElement>('[data-ov-card]').forEach((card) => {
    const cCat = card.dataset.ovCategory ?? ''
    const cSearch = card.dataset.ovSearch ?? ''
    const ok = (cat === '全部' || cCat === cat) && (needle.length === 0 || cSearch.includes(needle))
    card.hidden = !ok
    if (ok) {
      count += 1
    }
  })
  host.querySelectorAll<HTMLElement>('[data-ov-group]').forEach((sec) => {
    sec.hidden = sec.querySelector('a[data-ov-card]:not([hidden])') === null
  })
  visibleCount.value = count
}

function selectCategory(cat: string) {
  activeCategory.value = cat
  applyFilters(cat, keyword.value)
}

function onSearchInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  keyword.value = target?.value ?? ''
  applyFilters(activeCategory.value, keyword.value)
}
</script>

<template>
  <div class="ov-page">
    <header class="ov-header">
      <div>
        <h1 class="ov-title">组件总览</h1>
        <p class="ov-desc">共 {{ COMPONENTS_CATALOG.length }} 个按需导入的零 VDOM 组件，按功能分为 {{ CATEGORY_ORDER.length }} 个分类，点击卡片查看交互演示与 API 文档。</p>
      </div>
      <div class="ov-search" @input="onSearchInput">
        <LuInput name="ovSearch" type="search" size="sm" prefix-icon="search" placeholder="快速过滤当前列表..." aria-label="过滤组件总览" />
      </div>
    </header>

    <div class="ov-filter-bar" role="tablist" aria-label="按分类筛选组件">
      <button
        type="button"
        role="tab"
        class="ov-tab"
        :aria-selected="activeCategory === '全部' ? 'true' : 'false'"
        :class="activeCategory === '全部' ? 'ov-tab--active' : undefined"
        @click="selectCategory('全部')"
      >
        全部 ({{ COMPONENTS_CATALOG.length }})
      </button>
      <button
        v-for="g in grouped"
        type="button"
        role="tab"
        class="ov-tab"
        :aria-selected="activeCategory === g.category ? 'true' : 'false'"
        :class="activeCategory === g.category ? 'ov-tab--active' : undefined"
        @click="selectCategory(g.category)"
      >
        {{ g.category }} ({{ g.items.length }})
      </button>
    </div>

    <div ref="overviewGrid" class="ov-groups">
      <section v-for="group in grouped" class="ov-group" data-ov-group="true">
        <h2 class="ov-group-title">{{ group.category }}</h2>
        <LuGrid min-width="252px" gap="md">
          <a
            v-for="item in group.items"
            :href="href('/components/[slug]', { slug: item.slug })"
            class="ov-card"
            data-ov-card="true"
            :data-ov-category="item.category"
            :data-ov-search="`${item.name} ${item.title} ${item.category} ${item.summary}`.toLowerCase()"
          >
            <div class="ov-thumb" aria-hidden="true">
              <OverviewThumbC v-if="NEW_THUMB_SLUGS.has(item.slug)" :slug="item.slug" />
              <OverviewThumbA v-else-if="item.category === '基础' || item.category === '布局' || item.category === '表单'" :slug="item.slug" />
              <OverviewThumbB v-else :slug="item.slug" />
            </div>
            <div class="ov-meta">
              <div class="ov-meta-top">
                <span class="ov-name">{{ item.name }}</span>
              </div>
              <div class="ov-zh">{{ item.title }}</div>
              <p class="ov-summary">{{ item.summary }}</p>
            </div>
          </a>
        </LuGrid>
      </section>
    </div>

    <div v-show="visibleCount === 0" class="ov-empty">
      <LuEmpty icon="search" title="未找到匹配的组件" description="可尝试清除搜索关键词，或使用顶部 ⌘K 全局命令面板检索。" />
    </div>
  </div>
</template>

<style scoped>
.ov-page { display: flex; flex-direction: column; gap: 24px; }
.ov-header { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }
.ov-title {
  margin: 0 0 6px;
  font-family: var(--ui-font-display);
  font-size: clamp(1.5rem, 2.4vw, 1.9rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ui-heading, #1e2433);
}
.ov-desc { margin: 0; max-width: 62ch; font-size: 14px; color: var(--ui-gray, #767f90); }
.ov-search { width: min(280px, 100%); }
.ov-filter-bar { display: flex; flex-wrap: wrap; gap: 6px; border-bottom: 1px solid var(--ui-light-border, #ededef); padding-bottom: 12px; }
.ov-tab {
  height: 32px; padding: 0 12px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161); font-family: inherit; font-size: 13px; font-weight: 500;
  cursor: pointer; transition: border-color var(--ui-animate-time, 0.2s) ease, color var(--ui-animate-time, 0.2s) ease;
  &:hover { border-color: var(--ui-blue, #2a80eb); color: var(--ui-blue, #2a80eb); }
}
.ov-tab--active {
  border-color: var(--ui-blue, #2a80eb);
  background-color: var(--ui-list-selected, #e0f0ff);
  color: var(--ui-blue, #2a80eb);
  font-weight: 600;
}
.ov-groups { display: flex; flex-direction: column; gap: 32px; }
.ov-group { display: flex; flex-direction: column; gap: 14px; }
.ov-group[hidden], .ov-card[hidden] { display: none; }
.ov-group-title { margin: 0; font-family: var(--ui-font-display); font-size: 15.5px; font-weight: 700; color: var(--ui-heading, #1e2433); }
.ov-card {
  display: flex; flex-direction: column; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: calc(var(--ui-radius, 4px) + 2px); background: var(--ui-white, #ffffff);
  text-decoration: none; overflow: hidden;
  transition: border-color var(--ui-animate-time, 0.2s) ease, box-shadow var(--ui-animate-time, 0.2s) ease, transform var(--ui-animate-time, 0.2s) ease;
  &:hover { border-color: var(--ui-blue, #2a80eb); box-shadow: var(--ui-shadow-sm); transform: translateY(-2px); }
}
.ov-thumb {
  height: 112px; padding: 14px; display: flex; align-items: center; justify-content: center;
  background-color: var(--ui-light, #f7f9fa); border-bottom: 1px solid var(--ui-light-border, #ededef);
}
.ov-meta { padding: 14px 16px; display: flex; flex-direction: column; gap: 4px; }
.ov-meta-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ov-name { font-family: var(--ui-font-mono); font-size: 13.5px; font-weight: 600; color: var(--ui-heading, #1e2433); }
.ov-zh { font-size: 13px; font-weight: 600; color: var(--ui-dark, #4c5161); }
.ov-summary {
  margin: 2px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ui-gray, #767f90);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.ov-empty { padding: 24px 0; }
</style>
