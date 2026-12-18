<script setup lang="ts">
import type { TocItem } from '@/utils/markdown-docs'

const { items, title = '本页目录' } = defineProps<{
  items: readonly TocItem[]
  title?: string
}>()
</script>

<template>
  <aside v-if="items.length > 0" class="doc-toc" :aria-label="title">
    <nav class="doc-toc-inner">
      <div class="doc-toc-title">{{ title }}</div>
      <ul class="doc-toc-list">
        <li v-for="item in items" class="doc-toc-item">
          <a
            :href="`#${item.id}`"
            class="doc-toc-link"
            :class="item.level === 3 ? 'doc-toc-link--sub' : undefined"
          >
            {{ item.title }}
          </a>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<style scoped>
.doc-toc {
  width: 200px;
  flex: 0 0 200px;
}

.doc-toc-inner {
  position: sticky;
  top: calc(var(--site-header-height, 60px) + 28px);
  max-height: calc(100vh - var(--site-header-height, 60px) - 56px);
  overflow-y: auto;
  padding-left: 14px;
  border-left: 1px solid var(--ui-light-border, #ededef);
}

.doc-toc-title {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--ui-heading, #1e2433);
}

.doc-toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.doc-toc-item {
  min-width: 0;
}

.doc-toc-link {
  display: block;
  padding: 3px 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ui-gray, #767f90);
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color var(--ui-animate-time, 0.2s) ease;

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
  padding-left: 12px;
  font-size: 12px;
}

@media (max-width: 1279px) {
  .doc-toc {
    display: none;
  }
}
</style>
