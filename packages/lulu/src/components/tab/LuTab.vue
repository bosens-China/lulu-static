<script setup lang="ts">
import { ref, useId, useTemplateRef, watch } from 'vite-plugin-vue-static'
import type { LuTabItem } from '../../../dist/types.js'

export type { LuTabItem }

const {
  items = [
    { key: 'tab1', label: '概览' },
    { key: 'tab2', label: '配置' },
  ],
  modelValue = '',
  defaultActive = '',
  variant = 'line',
} = defineProps<{
  items?: readonly LuTabItem[]
  modelValue?: string
  defaultActive?: string
  variant?: 'line' | 'card' | 'pill'
}>()

const emit = defineEmits<{
  'update:modelValue': [key: string]
  change: [key: string]
}>()

defineSlots<Record<string, (() => unknown) | undefined>>()

const baseId = useId()
const tabListEl = useTemplateRef<HTMLDivElement>('tabListRef')

function resolveActiveIndex(key: string): number {
  if (key) {
    const matched = items.findIndex((item) => item.key === key && !item.disabled)
    if (matched >= 0) {
      return matched
    }
  }
  return items.findIndex((item) => !item.disabled)
}

const activeIndex = ref(resolveActiveIndex(modelValue || defaultActive))

watch(
  () => modelValue,
  (nextKey) => {
    if (!nextKey) {
      return
    }
    const nextIdx = items.findIndex((item) => item.key === nextKey && !item.disabled)
    if (nextIdx >= 0 && nextIdx !== activeIndex.value) {
      activeIndex.value = nextIdx
    }
  },
)

function focusTab(index: number) {
  const list = tabListEl.value
  if (!list) {
    return
  }
  const tabs = list.querySelectorAll<HTMLButtonElement>('[role="tab"]')
  tabs[index]?.focus()
}

function selectByIndex(index: number, moveFocus = false) {
  const target = items[index]
  if (!target || target.disabled) {
    return
  }
  activeIndex.value = index
  emit('update:modelValue', target.key)
  emit('change', target.key)
  if (moveFocus) {
    focusTab(index)
  }
}

function handleTabKeydown(event: KeyboardEvent) {
  const len = items.length
  if (len <= 1) {
    return
  }
  if (event.key === 'Home') {
    event.preventDefault()
    const firstEnabled = items.findIndex((item) => !item.disabled)
    if (firstEnabled >= 0) {
      selectByIndex(firstEnabled, true)
    }
    return
  }
  if (event.key === 'End') {
    event.preventDefault()
    for (let i = len - 1; i >= 0; i -= 1) {
      if (!items[i].disabled) {
        selectByIndex(i, true)
        break
      }
    }
    return
  }
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
    return
  }

  const dir = event.key === 'ArrowRight' ? 1 : -1
  event.preventDefault()
  for (let step = 1; step <= len; step += 1) {
    const nextIdx = (activeIndex.value + dir * step + len) % len
    if (!items[nextIdx].disabled) {
      selectByIndex(nextIdx, true)
      break
    }
  }
}
</script>

<template>
  <div class="lu-tabs" :class="`lu-tabs--${variant}`">
    <div ref="tabListRef" class="lu-tabs-list" role="tablist" @keydown="handleTabKeydown">
      <button
        v-for="(item, idx) in items"
        :id="`${baseId}-tab-${idx}`"
        type="button"
        role="tab"
        class="lu-tab-trigger"
        :class="[
          activeIndex === idx ? 'lu-tab-trigger--active' : '',
          item.disabled ? 'lu-tab-trigger--disabled' : '',
        ]"
        :aria-selected="activeIndex === idx ? 'true' : 'false'"
        :aria-controls="`${baseId}-panel-${idx}`"
        :disabled="item.disabled || undefined"
        :tabindex="activeIndex === idx ? 0 : -1"
        @click="selectByIndex(idx)"
      >
        {{ item.label }}
      </button>
    </div>

    <div class="lu-tabs-panels">
      <div
        v-for="(item, idx) in items"
        v-show="activeIndex === idx"
        :id="`${baseId}-panel-${idx}`"
        class="lu-tab-panel"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-${idx}`"
      >
        <slot :name="item.key"><slot :name="`panel${idx + 1}`" /></slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lu-tabs {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.lu-tabs-list {
  display: flex;
  align-items: center;
  gap: 4px;
  border-bottom: 1px solid var(--ui-border, #d0d0d5);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
}

.lu-tab-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: 0;
  background: transparent;
  color: var(--ui-gray, #767f90);
  font-family: inherit;
  font-size: var(--ui-font, 14px);
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition: color var(--ui-animate-time, 0.2s) ease, background-color var(--ui-animate-time, 0.2s) ease;

  &:hover:not(:disabled) {
    color: var(--ui-heading, #1e2433);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: -2px;
    border-radius: var(--ui-radius, 4px);
  }

  &.lu-tab-trigger--active {
    color: var(--ui-blue, #2a80eb);
    font-weight: 600;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background-color: var(--ui-blue, #2a80eb);
    }
  }

  &.lu-tab-trigger--disabled {
    opacity: var(--ui-opacity, 0.45);
    cursor: not-allowed;
  }
}

.lu-tabs--card {
  .lu-tabs-list {
    gap: 6px;
    padding: 0 4px;
  }

  .lu-tab-trigger {
    border: 1px solid transparent;
    border-bottom: 0;
    border-radius: var(--ui-radius, 4px) var(--ui-radius, 4px) 0 0;

    &.lu-tab-trigger--active {
      border-color: var(--ui-border, #d0d0d5);
      background-color: var(--ui-white, #ffffff);

      &::after {
        background-color: var(--ui-white, #ffffff);
      }
    }
  }
}

.lu-tabs--pill {
  .lu-tabs-list {
    display: inline-flex;
    align-self: flex-start;
    padding: 4px;
    gap: 4px;
    border-bottom: 0;
    border: 1px solid var(--ui-border, #d0d0d5);
    border-radius: calc(var(--ui-radius, 4px) + 2px);
    background-color: var(--ui-light, #f7f9fa);
  }

  .lu-tab-trigger {
    height: 32px;
    padding: 0 14px;
    border-radius: var(--ui-radius, 4px);

    &.lu-tab-trigger--active {
      background-color: var(--ui-white, #ffffff);
      color: var(--ui-heading, #1e2433);
      box-shadow: var(--ui-shadow-sm, 0 1px 4px rgba(15, 23, 42, 0.08));

      &::after {
        display: none;
      }
    }
  }
}

.lu-tabs-panels {
  padding-top: 16px;
}

.lu-tab-panel:empty {
  display: none;
}
</style>
