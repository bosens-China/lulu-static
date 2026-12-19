<script setup lang="ts">
import { ref } from 'vite-plugin-vue-static'
import LuIcon from '../icon/LuIcon.vue'
import LuScrollbar from '../scrollbar/LuScrollbar.vue'
import { showLightTip } from '../../../dist/utils/light-tip.js'

const {
  title = '',
  lang = 'vue',
  code = '',
  highlightedHtml = '',
  showHeader = true,
} = defineProps<{
  title?: string
  lang?: string
  code?: string
  highlightedHtml?: string
  showHeader?: boolean
}>()

const copied = ref(false)
let resetTimer: number | undefined

async function handleCopy() {
  if (!code) {
    return
  }
  let ok = false
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(code)
      ok = true
    }
  } catch {
    ok = false
  }
  if (!ok) {
    const area = document.createElement('textarea')
    area.value = code
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    } finally {
      document.body.removeChild(area)
    }
  }
  if (!ok) {
    showLightTip('复制失败，请手动复制', 'danger')
    return
  }
  copied.value = true
  showLightTip(title ? `已复制「${title}」代码` : '代码已复制到剪贴板', 'success')
  if (resetTimer !== undefined) {
    window.clearTimeout(resetTimer)
  }
  resetTimer = window.setTimeout(() => {
    copied.value = false
    resetTimer = undefined
  }, 1800)
}
</script>

<template>
  <div class="lu-code-block">
    <div v-if="showHeader" class="lu-code-head">
      <div class="lu-code-meta">
        <span v-if="title" class="lu-code-title">{{ title }}</span>
        <span v-if="title && lang" class="lu-code-dot" aria-hidden="true">·</span>
        <span v-if="lang" class="lu-code-lang">{{ lang }}</span>
      </div>
      <button
        v-show="Boolean(code)"
        type="button"
        class="lu-code-copy"
        :aria-label="copied ? '已复制代码' : '复制代码'"
        @click="handleCopy"
      >
        <span v-show="!copied" class="lu-code-copy-inner"><LuIcon name="copy" :size="14" /><span>复制代码</span></span>
        <span v-show="copied" class="lu-code-copy-inner"><LuIcon name="check" :size="14" /><span>已复制</span></span>
      </button>
    </div>

    <LuScrollbar axis="x" overscroll="auto" class="lu-code-scroll">
      <div v-if="highlightedHtml" class="lu-code-body" v-html="highlightedHtml" />
      <pre v-else class="lu-code-fallback"><code>{{ code }}</code></pre>
    </LuScrollbar>
  </div>
</template>

<style scoped>
.lu-code-block {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: calc(var(--ui-radius, 4px) + 2px);
  background-color: var(--ui-code-bg, var(--ui-light, #f7f9fa));
  overflow: hidden;
}

.lu-code-head {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
  background-color: var(--ui-white, #ffffff);
}

.lu-code-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--ui-gray, #767f90);
}

.lu-code-title {
  font-weight: 600;
  color: var(--ui-heading, #1e2433);
}

.lu-code-lang {
  font-family: var(--ui-font-mono, ui-monospace, monospace);
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.lu-code-copy {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px);
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color var(--ui-animate-time, 0.2s) ease, color var(--ui-animate-time, 0.2s) ease;

  &:hover {
    border-color: var(--ui-blue, #2a80eb);
    color: var(--ui-blue, #2a80eb);
  }
}

.lu-code-copy-inner {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.lu-code-scroll {
  flex: 1 1 auto;
  width: 100%;
}

.lu-code-body {
  width: max-content;
  min-width: 100%;
}

.lu-code-body :deep(pre.shiki) {
  margin: 0;
  padding: 14px 18px 16px;
  background-color: transparent !important;
  font-family: var(--ui-font-mono, ui-monospace, monospace);
  font-size: 13px;
  line-height: 1.65;
  overflow: visible;
}

.lu-code-fallback {
  margin: 0;
  width: max-content;
  min-width: 100%;
  padding: 14px 18px 16px;
  font-family: var(--ui-font-mono, ui-monospace, monospace);
  font-size: 13px;
  line-height: 1.65;
  color: var(--ui-dark, #4c5161);
}
</style>
