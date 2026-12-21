<script setup lang="ts">
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'
import LuLayout from '@vue-static-template/lulu/LuLayout.vue'
import LuScrollbar from '@vue-static-template/lulu/LuScrollbar.vue'
import LuDrawer from '@vue-static-template/lulu/LuDrawer.vue'
import LuMenu from '@vue-static-template/lulu/LuMenu.vue'
import type { LuMenuGroup } from '@vue-static-template/lulu/types'
import SiteFooter from '@/components/SiteFooter.vue'
import { GUIDE_GROUP_ORDER, GUIDES_CATALOG } from '@/data/guide-catalog'
import { handleMdCodeCopyClick } from '@/utils/doc-copy'

const { currentPath = '/guide/index', rootPrefix = '../' } = defineProps<{
  currentPath?: string
  pageTitle?: string
  rootPrefix?: string
}>()

defineSlots<{
  default?: () => unknown
}>()

const normalizedPath = currentPath.replace(/\.html$/, '').replace(/\/+$/, '')

const isIndexPath =
  normalizedPath === '/guide' ||
  normalizedPath === '/guide/index' ||
  normalizedPath === '/guide/getting-started'

const groups = GUIDE_GROUP_ORDER.map((group) => ({
  group,
  items: GUIDES_CATALOG.filter((item) => item.group === group).map((item) => ({
    ...item,
    active: item.isIndex ? isIndexPath : normalizedPath === `/guide/${item.slug}`,
  })),
})).filter((entry) => entry.items.length > 0)

const activeGuide = groups.flatMap((g) => g.items).find((item) => item.active)
const mobileBarMeta = activeGuide ? `指南 · ${activeGuide.group}` : '使用指南'

const menuGroups: LuMenuGroup[] = groups.map((entry) => ({
  title: entry.group,
  items: entry.items.map((item) => ({
    label: item.title,
    href: `${rootPrefix}guide/${item.href}`,
    active: item.active,
  })),
}))

function handleMdCopy(event: Event) {
  void handleMdCodeCopyClick(event)
}
</script>

<template>
  <LuLayout
    max-width="1440px"
    sider-width="260px"
    header-offset="var(--site-header-height, 60px)"
    min-height="calc(100vh - var(--site-header-height, 60px))"
    sider-aria-label="使用指南目录"
    sider-persist-key="lulu-guide"
    :hide-sider-on-mobile="true"
  >
    <template #sider>
      <div class="guide-sidebar-top">
        <div class="guide-sidebar-title">
          <LuIcon name="book-open" :size="16" />
          <span>使用指南</span>
        </div>
        <p class="guide-sidebar-sub">vite-plugin-vue-static 实战文档</p>
      </div>

      <LuScrollbar tag="div" class="guide-sidebar-nav" size="thin">
        <LuMenu mode="vertical" :groups="menuGroups" aria-label="指南文章导航" />
      </LuScrollbar>
    </template>

    <div class="mobile-toc-bar">
      <LuDrawer
        title="使用指南"
        placement="left"
        width="280px"
        trigger-label="目录"
        trigger-icon="menu"
        trigger-variant="ghost"
        trigger-size="sm"
        trigger-aria-label="打开使用指南目录"
      >
        <div class="mobile-site-links" aria-label="站点导航">
          <a :href="`${rootPrefix}index.html`" class="mobile-site-link">概览</a>
          <a :href="`${rootPrefix}guide/index.html`" class="mobile-site-link mobile-site-link--active">指南</a>
          <a :href="`${rootPrefix}components/index.html`" class="mobile-site-link">组件</a>
        </div>

        <div class="mobile-toc-nav">
          <LuMenu mode="vertical" :groups="menuGroups" aria-label="移动端指南目录" />
        </div>
      </LuDrawer>
      <span class="mobile-toc-current">{{ mobileBarMeta }}</span>
    </div>

    <div class="guide-content" @click="handleMdCopy">
      <slot />
    </div>

    <SiteFooter :compact="true" />
  </LuLayout>
</template>

<style scoped>
.guide-sidebar-top {
  flex-shrink: 0;
  padding: 16px 16px 12px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
}

.guide-sidebar-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ui-heading, #1e2433);
}

.guide-sidebar-sub {
  margin: 4px 0 0;
  font-family: var(--ui-font-mono, monospace);
  font-size: 11.5px;
  color: var(--ui-gray, #767f90);
}

.guide-sidebar-nav {
  flex: 1 1 auto;
  padding: 12px 10px 24px;
}

.mobile-toc-bar {
  display: none;
}

.mobile-site-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
}

.mobile-site-link {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  border-radius: var(--ui-radius, 4px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-dark, #4c5161);
  text-decoration: none;
  background-color: var(--ui-light, #f7f9fa);

  &:hover {
    color: var(--ui-blue, #2a80eb);
  }
}

.mobile-site-link--active {
  background-color: var(--ui-list-selected, #e0f0ff);
  color: var(--ui-blue, #2a80eb);
  font-weight: 600;
}

.mobile-toc-nav {
  display: flex;
  flex-direction: column;
}

.guide-content {
  flex: 1 0 auto;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 36px 40px 64px;
}

@media (max-width: 960px) {
  .mobile-toc-bar {
    position: sticky;
    top: var(--site-header-height, 60px);
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    height: 44px;
    padding: 0 12px;
    border-bottom: 1px solid var(--ui-light-border, #ededef);
    background-color: color-mix(in srgb, var(--ui-page-bg, #ffffff) 94%, transparent);
    backdrop-filter: blur(8px);
  }

  .mobile-toc-current {
    font-size: 12.5px;
    font-weight: 500;
    color: var(--ui-gray, #767f90);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .guide-content {
    padding: 20px 16px 48px;
  }
}
</style>
