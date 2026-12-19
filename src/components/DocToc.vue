<script setup lang="ts">
import { useTemplateRef, watchEffect } from 'vite-plugin-vue-static'
import LuScrollbar from '@vue-static-template/lulu/LuScrollbar.vue'
import { bindDocTocScrollSpy } from '@/utils/doc-toc'
import type { TocItem } from '@/utils/markdown-docs'

const { items, title = '本页目录' } = defineProps<{
  items: readonly TocItem[]
  title?: string
}>()

const tocRoot = useTemplateRef<HTMLElement>('tocRoot')

watchEffect((onCleanup) => {
  const el = tocRoot.value
  if (!el) {
    return
  }
  const cleanup = bindDocTocScrollSpy(el)
  onCleanup(cleanup)
})
</script>

<template>
  <aside v-if="items.length > 0" ref="tocRoot" class="doc-toc">
    <LuScrollbar tag="nav" class="doc-toc-inner" size="thin" :aria-label="title">
      <div class="doc-toc-title">{{ title }}</div>
      <ul class="doc-toc-list">
        <li v-for="(item, idx) in items" class="doc-toc-item">
          <a
            :href="`#${item.id}`"
            :data-toc-id="item.id"
            class="doc-toc-link"
            :class="[
              item.level === 3 ? 'doc-toc-link--sub' : '',
              idx === 0 ? 'doc-toc-link--active' : '',
            ]"
            :aria-current="idx === 0 ? 'location' : undefined"
          >
            {{ item.title }}
          </a>
        </li>
      </ul>
    </LuScrollbar>
  </aside>
</template>

<style scoped>
.doc-toc {
  position: sticky;
  top: calc(var(--site-header-height, 60px) + 28px);
  align-self: flex-start;
  width: 200px;
  flex: 0 0 200px;
}

.doc-toc-inner {
  max-height: calc(100vh - var(--site-header-height, 60px) - 56px);
}

.doc-toc-title {
  margin-bottom: 10px;
  padding-left: 15px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--ui-heading, #1e2433);
}

.doc-toc-list {
  margin: 0 0 0 1px;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-left: 1px solid var(--ui-light-border, #ededef);
}

.doc-toc-item {
  min-width: 0;
}

.doc-toc-link {
  position: relative;
  display: block;
  padding: 4px 0 4px 14px;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ui-gray, #767f90);
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color var(--ui-animate-time, 0.2s) ease;

  &::before {
    content: '';
    position: absolute;
    left: -1px;
    top: 4px;
    bottom: 4px;
    width: 2px;
    border-radius: 2px;
    background-color: transparent;
    transition: background-color var(--ui-animate-time, 0.2s) ease;
  }

  &:hover {
    color: var(--ui-blue, #2a80eb);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.doc-toc-link--sub {
  padding-left: 26px;
  font-size: 12px;
}

.doc-toc-link--active {
  color: var(--ui-blue, #2a80eb);
  font-weight: 600;

  &::before {
    background-color: var(--ui-blue, #2a80eb);
  }
}

@media (max-width: 1279px) {
  .doc-toc {
    display: none;
  }
}
</style>
