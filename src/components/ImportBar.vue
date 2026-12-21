<script setup lang="ts">
import { ref, useTemplateRef } from 'vite-plugin-vue-static'
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'
import { copyTextToClipboard } from '@/utils/doc-copy'

const { name, importPath } = defineProps<{
  name: string
  importPath: string
}>()

const codeEl = useTemplateRef<HTMLElement>('importCode')
const copied = ref(false)
let copyTimer: number | undefined

async function handleCopy() {
  const text = codeEl.value?.textContent?.trim() ?? ''
  if (!text) {
    return
  }
  await copyTextToClipboard(text)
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
  <div v-if="importPath" class="import-bar">
    <code ref="importCode" class="import-bar-code">
      <span class="import-kw">{{ 'import ' }}</span>
      <span class="import-id">{{ name }}</span>
      <span class="import-kw">{{ ' from ' }}</span>
      <span class="import-str">'{{ importPath }}'</span>
    </code>
    <button
      type="button"
      class="import-bar-copy"
      :class="copied ? 'import-bar-copy--ok' : undefined"
      :aria-label="`复制 ${name} 导入语句`"
      @click="handleCopy"
    >
      <span v-show="!copied" class="import-bar-btn-inner">
        <LuIcon name="copy" :size="14" />
        <span>复制</span>
      </span>
      <span v-show="copied" class="import-bar-btn-inner">
        <LuIcon name="check" :size="14" />
        <span>已复制</span>
      </span>
    </button>
  </div>
</template>

<style scoped>
.import-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 10px 7px 14px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px);
  background-color: var(--ui-code-bg, var(--ui-light, #f7f9fa));
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.import-bar-code {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 0;
  overflow-x: auto;
  white-space: nowrap;
  font-family: var(--ui-font-mono);
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ui-heading, #1e2433);

  &::-webkit-scrollbar { height: 6px; }
  &::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { border-radius: 999px; border: 1.5px solid transparent; background-clip: padding-box; background-color: transparent; }
  &:hover::-webkit-scrollbar-thumb { background-color: var(--ui-scrollbar-thumb, rgba(24, 24, 27, 0.18)); }
}

@supports not selector(::-webkit-scrollbar) {
  .import-bar-code { scrollbar-width: thin; scrollbar-color: transparent transparent; }
  .import-bar-code:hover { scrollbar-color: var(--ui-scrollbar-thumb, rgba(24, 24, 27, 0.18)) transparent; }
}

.import-kw {
  color: var(--ui-blue, #2a80eb);
}

.import-id {
  font-weight: 600;
  color: var(--ui-heading, #1e2433);
}

.import-str {
  color: var(--ui-green, #1cad70);
}

.import-bar-copy {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 9px;
  border: 1px solid transparent;
  border-radius: var(--ui-radius, 4px);
  background: transparent;
  color: var(--ui-gray, #767f90);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    background-color var(--ui-animate-time, 0.2s) ease,
    border-color var(--ui-animate-time, 0.2s) ease,
    color var(--ui-animate-time, 0.2s) ease;

  &:hover {
    border-color: var(--ui-border, #d0d0d5);
    background-color: var(--ui-white, #ffffff);
    color: var(--ui-heading, #1e2433);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 1px;
  }
}

.import-bar-copy--ok {
  color: var(--ui-green, #1cad70);
}

.import-bar-btn-inner {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
</style>
