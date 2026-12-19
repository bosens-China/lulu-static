<script setup lang="ts">
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'
import LuLayout from '@vue-static-template/lulu/LuLayout.vue'
import LuScrollbar from '@vue-static-template/lulu/LuScrollbar.vue'
import LuDrawer from '@vue-static-template/lulu/LuDrawer.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { CATEGORY_ORDER, COMPONENTS_CATALOG } from '@/data/components-catalog'
import { handleMdCodeCopyClick } from '@/utils/doc-copy'

const { currentPath = '/components/index', rootPrefix = '../' } = defineProps<{
  currentPath?: string
  pageTitle?: string
  rootPrefix?: string
}>()

defineSlots<{
  default?: () => unknown
}>()

const normalizedPath = currentPath.replace(/\.html$/, '').replace(/\/+$/, '')

const groups = CATEGORY_ORDER.map((category) => ({
  category,
  items: COMPONENTS_CATALOG.filter((item) => item.category === category).map((item) => ({
    ...item,
    active: normalizedPath === `/components/${item.slug}`,
  })),
}))

const isOverview = normalizedPath === '/components' || normalizedPath === '/components/index'

const activeComponent = groups.flatMap((g) => g.items).find((item) => item.active)
const mobileBarMeta = isOverview
  ? `全部组件 (${COMPONENTS_CATALOG.length})`
  : activeComponent
    ? `组件 · ${activeComponent.category}`
    : '组件目录'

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
    sider-aria-label="组件目录"
    :hide-sider-on-mobile="true"
  >
    <template #sider>
      <div class="docs-sidebar-top">
        <a
          :href="`${rootPrefix}components/index.html`"
          class="docs-overview-link"
          :class="isOverview ? 'docs-link--active' : undefined"
        >
          <LuIcon name="layout-grid" :size="16" />
          <span>组件总览</span>
          <span class="docs-overview-num">{{ COMPONENTS_CATALOG.length }}</span>
        </a>
      </div>

      <LuScrollbar tag="nav" class="docs-sidebar-nav" size="thin" aria-label="组件导航列表">
        <div v-for="group in groups" class="docs-group">
          <div class="docs-group-label">{{ group.category }}</div>
          <a
            v-for="item in group.items"
            :href="`${rootPrefix}components/${item.slug}.html`"
            class="docs-link"
            :class="item.active ? 'docs-link--active' : undefined"
          >
            <span class="docs-link-name">{{ item.name }}</span>
            <span class="docs-link-zh">{{ item.title }}</span>
          </a>
        </div>
      </LuScrollbar>
    </template>

    <div class="mobile-toc-bar">
      <LuDrawer
        title="组件目录"
        placement="left"
        width="290px"
        trigger-label="目录"
        trigger-icon="menu"
        trigger-variant="ghost"
        trigger-size="sm"
        trigger-aria-label="打开组件目录"
      >
        <div class="mobile-site-links" aria-label="站点导航">
          <a :href="`${rootPrefix}index.html`" class="mobile-site-link">概览</a>
          <a :href="`${rootPrefix}guide/index.html`" class="mobile-site-link">指南</a>
          <a :href="`${rootPrefix}components/index.html`" class="mobile-site-link mobile-site-link--active">组件</a>
        </div>

        <nav class="mobile-toc-nav" aria-label="移动端组件目录">
          <a
            :href="`${rootPrefix}components/index.html`"
            class="docs-overview-link"
            :class="isOverview ? 'docs-link--active' : undefined"
          >
            <LuIcon name="layout-grid" :size="16" />
            <span>组件总览</span>
            <span class="docs-overview-num">{{ COMPONENTS_CATALOG.length }}</span>
          </a>
          <div v-for="group in groups" class="docs-group">
            <div class="docs-group-label">{{ group.category }}</div>
            <a
              v-for="item in group.items"
              :href="`${rootPrefix}components/${item.slug}.html`"
              class="docs-link"
              :class="item.active ? 'docs-link--active' : undefined"
            >
              <span class="docs-link-name">{{ item.name }}</span>
              <span class="docs-link-zh">{{ item.title }}</span>
            </a>
          </div>
        </nav>
      </LuDrawer>
      <span class="mobile-toc-current">{{ mobileBarMeta }}</span>
    </div>

    <div class="docs-content" @click="handleMdCopy">
      <slot />
    </div>

    <SiteFooter :compact="true" />
  </LuLayout>
</template>

<style scoped>
.docs-sidebar-top {
  flex-shrink: 0;
  padding: 14px 14px 10px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
}

.docs-overview-link {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--ui-radius, 4px);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-heading, #1e2433);
  text-decoration: none;

  &:hover {
    background-color: var(--ui-list-hover, #f0f7ff);
    color: var(--ui-blue, #2a80eb);
  }
}

.docs-overview-num {
  margin-left: auto;
  font-family: var(--ui-font-mono, monospace);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-gray, #767f90);
}

.docs-sidebar-nav {
  flex: 1 1 auto;
  padding: 10px 10px 24px;
}

.docs-group {
  margin-bottom: 14px;
}

.docs-group-label {
  padding: 6px 10px 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--ui-gray, #767f90);
}

.docs-link {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: var(--ui-radius, 4px);
  text-decoration: none;
  color: var(--ui-dark, #4c5161);
  font-size: 13.5px;
  transition: background-color var(--ui-animate-time, 0.2s) ease, color var(--ui-animate-time, 0.2s) ease;

  &:hover {
    background-color: var(--ui-list-hover, #f0f7ff);
    color: var(--ui-blue, #2a80eb);
  }
}

.docs-link--active {
  background-color: var(--ui-list-selected, #e0f0ff);
  color: var(--ui-blue, #2a80eb);
  font-weight: 600;
}

.docs-link-name {
  font-family: var(--ui-font-mono, monospace);
  font-size: 12.5px;
}

.docs-link-zh {
  font-size: 12px;
  color: var(--ui-gray, #767f90);
}

.docs-link--active .docs-link-zh {
  color: var(--ui-blue, #2a80eb);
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
  gap: 6px;
}

.docs-content {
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

  .docs-content {
    padding: 20px 16px 48px;
  }
}
</style>
