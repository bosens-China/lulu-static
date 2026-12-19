<script setup lang="ts">
import { ref, useId, useTemplateRef } from 'vue'

export interface LuTabItem {
  key: string
  label: string
  disabled?: boolean
}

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

defineSlots<{
  panel1?: () => unknown
  panel2?: () => unknown
  panel3?: () => unknown
  panel4?: () => unknown
  panel5?: () => unknown
}>()

const baseId = useId()
const tabListEl = useTemplateRef<HTMLDivElement>('tabListRef')
const initialKey = modelValue || defaultActive
const preferredIndex = initialKey
  ? items.findIndex((item) => item.key === initialKey && !item.disabled)
  : -1
const firstEnabledIndex = items.findIndex((item) => !item.disabled)
const activeIndex = ref(preferredIndex >= 0 ? preferredIndex : firstEnabledIndex)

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
        :aria-controls="idx < 5 ? `${baseId}-panel-${idx}` : undefined"
        :disabled="item.disabled || undefined"
        :tabindex="activeIndex === idx ? 0 : -1"
        @click="selectByIndex(idx)"
      >
        {{ item.label }}
      </button>
    </div>

    <div class="lu-tabs-panels">
      <div
        v-if="items.length >= 1"
        v-show="activeIndex === 0"
        :id="`${baseId}-panel-0`"
        class="lu-tab-panel"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-0`"
      >
        <slot name="panel1" />
      </div>
      <div
        v-if="items.length >= 2"
        v-show="activeIndex === 1"
        :id="`${baseId}-panel-1`"
        class="lu-tab-panel"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-1`"
      >
        <slot name="panel2" />
      </div>
      <div
        v-if="items.length >= 3"
        v-show="activeIndex === 2"
        :id="`${baseId}-panel-2`"
        class="lu-tab-panel"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-2`"
      >
        <slot name="panel3" />
      </div>
      <div
        v-if="items.length >= 4"
        v-show="activeIndex === 3"
        :id="`${baseId}-panel-3`"
        class="lu-tab-panel"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-3`"
      >
        <slot name="panel4" />
      </div>
      <div
        v-if="items.length >= 5"
        v-show="activeIndex === 4"
        :id="`${baseId}-panel-4`"
        class="lu-tab-panel"
        role="tabpanel"
        :aria-labelledby="`${baseId}-tab-4`"
      >
        <slot name="panel5" />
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
      bottom: -1px;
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
