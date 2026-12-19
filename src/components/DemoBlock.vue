<script setup lang="ts">
import { computed, ref } from 'vite-plugin-vue-static'
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'
import LuScrollbar from '@vue-static-template/lulu/LuScrollbar.vue'
import { copyTextToClipboard } from '@/utils/doc-copy'

const {
  title = '示例演示',
  description = '',
  anchorId = '',
  code = '',
  highlightedHtml = '',
  defaultExpanded = false,
} = defineProps<{
  title?: string
  description?: string
  anchorId?: string
  code?: string
  highlightedHtml?: string
  defaultExpanded?: boolean
}>()

defineSlots<{
  default?: () => unknown
}>()

const expanded = ref(defaultExpanded)
const copied = ref(false)
let copyTimer: number | undefined

const toggleText = computed(() => (expanded.value ? '收起源码' : '查看源码'))

function toggleCode() {
  expanded.value = !expanded.value
}

async function copyCode() {
  if (!code) {
    return
  }
  await copyTextToClipboard(code)
  copied.value = true
  if (copyTimer !== undefined) {
    window.clearTimeout(copyTimer)
  }
  copyTimer = window.setTimeout(() => {
    copied.value = false
    copyTimer = undefined
  }, 1500)
}
</script>

<template>
  <section class="demo-section">
    <div class="demo-section-head">
      <h3 :id="anchorId || undefined" class="demo-section-title">{{ title }}</h3>
      <p v-if="description" class="demo-section-desc">{{ description }}</p>
    </div>

    <div class="demo-box">
      <div class="demo-box-stage">
        <slot />
      </div>

      <div class="demo-box-bar">
        <button
          type="button"
          class="demo-bar-btn"
          :class="copied ? 'demo-bar-btn--copied' : undefined"
          :aria-label="`复制${title}代码`"
          @click="copyCode"
        >
          <span v-show="!copied" class="demo-bar-inner"><LuIcon name="copy" :size="14" /><span>复制代码</span></span>
          <span v-show="copied" class="demo-bar-inner"><LuIcon name="check" :size="14" /><span>已复制</span></span>
        </button>

        <button
          type="button"
          class="demo-bar-btn"
          :class="expanded ? 'demo-bar-btn--active' : undefined"
          :aria-expanded="expanded ? 'true' : 'false'"
          :aria-label="`${toggleText}：${title}`"
          @click="toggleCode"
        >
          <LuIcon name="code" :size="14" />
          <span>{{ toggleText }}</span>
        </button>
      </div>

      <div v-show="expanded" class="demo-box-code">
        <LuScrollbar axis="x" overscroll="auto" class="demo-code-scroll">
          <div v-if="highlightedHtml" class="demo-code-shiki" v-html="highlightedHtml"></div>
          <pre v-else class="demo-code-raw"><code>{{ code }}</code></pre>
        </LuScrollbar>
      </div>
    </div>
  </section>
</template>

<style scoped>
.demo-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  max-width: 100%;
}

.demo-section-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.demo-section-title {
  margin: 0;
  font-family: var(--ui-font-display);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ui-heading, #1e2433);
  scroll-margin-top: calc(var(--site-header-height, 60px) + 20px);
}

.demo-section-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--ui-gray, #767f90);
}

.demo-box {
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: calc(var(--ui-radius, 4px) + 2px);
  background-color: var(--ui-page-bg, #ffffff);
  overflow: hidden;
}

.demo-box-stage {
  padding: 24px 20px;
}

.demo-box-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  padding: 6px 12px;
  border-top: 1px solid var(--ui-light-border, #ededef);
  background-color: transparent;
}

.demo-bar-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border: 1px solid transparent;
  border-radius: var(--ui-radius, 4px);
  background-color: transparent;
  color: var(--ui-gray, #767f90);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--ui-animate-time, 0.2s) ease,
    color var(--ui-animate-time, 0.2s) ease,
    border-color var(--ui-animate-time, 0.2s) ease;

  &:hover {
    background-color: var(--ui-light, #f7f9fa);
    color: var(--ui-heading, #1e2433);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 1px;
  }
}

.demo-bar-inner {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.demo-bar-btn--active {
  background-color: var(--ui-list-selected, #e0f0ff);
  color: var(--ui-blue, #2a80eb);
}

.demo-bar-btn--copied {
  color: var(--ui-green, #1cad70);
}

.demo-box-code {
  border-top: 1px solid var(--ui-light-border, #ededef);
  background-color: var(--ui-code-bg, var(--ui-light, #f7f9fa));
}

.demo-code-scroll {
  width: 100%;
}

.demo-code-shiki {
  width: max-content;
  min-width: 100%;
}

.demo-code-shiki :deep(pre.shiki) {
  margin: 0;
  padding: 14px 18px 16px;
  background-color: transparent !important;
  font-family: var(--ui-font-mono, ui-monospace, monospace);
  font-size: 13px;
  line-height: 1.65;
  overflow: visible;
}

.demo-code-raw {
  margin: 0;
  width: max-content;
  min-width: 100%;
  padding: 14px 18px 16px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--ui-dark, #4c5161);
}
</style>
