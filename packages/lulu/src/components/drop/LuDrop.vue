<script setup lang="ts">
import { computed, ref, useId, useTemplateRef } from 'vue'

export interface LuDropItem {
  value: string
  label: string
  hint?: string
  disabled?: boolean
}

const {
  triggerLabel = '更多操作',
  items = [],
  align = 'left',
  size = 'md',
} = defineProps<{
  triggerLabel?: string
  items?: readonly LuDropItem[]
  align?: 'left' | 'right'
  size?: 'sm' | 'md' | 'lg'
}>()

const emit = defineEmits<{
  select: [value: string]
}>()

defineSlots<{
  trigger?: () => unknown
}>()

const menuId = useId()
const rootEl = useTemplateRef<HTMLDivElement>('dropRoot')
const triggerWrapEl = useTemplateRef<HTMLSpanElement>('triggerWrap')
const panelEl = useTemplateRef<HTMLDivElement>('dropPanel')
const open = ref(false)
const ariaExpanded = computed(() => (open.value ? 'true' : 'false'))
const triggerClass = `lu-drop-trigger lu-drop-trigger--${size}`
const panelClass = `lu-drop-panel lu-drop-panel--${align}`

function getEnabledItems(): HTMLElement[] {
  if (!panelEl.value) {
    return []
  }
  return Array.from(panelEl.value.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)'))
}

function focusTrigger() {
  const target = triggerWrapEl.value?.querySelector<HTMLElement>('button, a, [tabindex]')
  target?.focus()
}

function focusMenuIndex(index: number) {
  const list = getEnabledItems()
  if (list.length === 0) {
    return
  }
  const safe = index < 0 ? list.length - 1 : ((index % list.length) + list.length) % list.length
  list[safe]?.focus()
}

function toggleDrop() {
  open.value = !open.value
}

function closeDrop() {
  open.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (!open.value) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      open.value = true
      const targetIndex = event.key === 'ArrowUp' ? -1 : 0
      queueMicrotask(() => {
        focusMenuIndex(targetIndex)
      })
    }
    return
  }

  if (event.key === 'Escape') {
    event.preventDefault()
    closeDrop()
    focusTrigger()
    return
  }

  if (event.key === 'Tab') {
    closeDrop()
    return
  }

  const list = getEnabledItems()
  if (list.length === 0) {
    return
  }
  const active = typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null
  const currentIdx = active ? list.indexOf(active) : -1

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusMenuIndex(currentIdx < 0 ? 0 : currentIdx + 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    focusMenuIndex(currentIdx <= 0 ? list.length - 1 : currentIdx - 1)
  } else if (event.key === 'Home') {
    event.preventDefault()
    focusMenuIndex(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    focusMenuIndex(list.length - 1)
  }
}

function handleSelect(value: string) {
  closeDrop()
  emit('select', value)
  focusTrigger()
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (event: MouseEvent) => {
    if (!open.value) {
      return
    }
    const target = event.target as Node | null
    if (target && rootEl.value && !rootEl.value.contains(target)) {
      open.value = false
    }
  })
}
</script>

<template>
  <div ref="dropRoot" class="lu-drop" @keydown="handleKeydown">
    <span ref="triggerWrap" class="lu-drop-trigger-wrap" @click="toggleDrop">
      <slot name="trigger">
        <button
          type="button"
          :class="triggerClass"
          :aria-expanded="ariaExpanded"
          aria-haspopup="menu"
          :aria-controls="menuId"
        >
          <span>{{ triggerLabel }}</span>
          <span class="lu-drop-caret" :class="{ 'lu-drop-caret--open': open }" aria-hidden="true"></span>
        </button>
      </slot>
    </span>

    <div v-show="open" :id="menuId" ref="dropPanel" role="menu" :class="panelClass">
      <button
        v-for="item in items"
        type="button"
        role="menuitem"
        class="lu-drop-item"
        :disabled="item.disabled"
        @click="handleSelect(item.value)"
      >
        <span class="lu-drop-item-label">{{ item.label }}</span>
        <span v-if="item.hint" class="lu-drop-item-hint">{{ item.hint }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.lu-drop {
  position: relative;
  display: inline-block;
}

.lu-drop-trigger-wrap {
  display: inline-flex;
  align-items: center;
}

.lu-drop-trigger {
  --_drop-height: var(--ui-component-height, 40px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: var(--_drop-height);
  padding: 0 14px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-drop-radius, var(--ui-radius, 4px));
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: var(--ui-font, 14px);
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    border-color: var(--ui-dark-border, #ababaf);
    background-color: var(--ui-light, #f7f9fa);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 2px;
  }
}

.lu-drop-trigger--sm {
  --_drop-height: calc(var(--ui-component-height, 40px) - 8px);
  padding: 0 11px;
  font-size: 13px;
}

.lu-drop-trigger--lg {
  --_drop-height: calc(var(--ui-component-height, 40px) + 6px);
  padding: 0 18px;
  font-size: 15px;
}

.lu-drop-caret {
  width: 7px;
  height: 7px;
  border-right: 1.6px solid currentColor;
  border-bottom: 1.6px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  transition: transform var(--ui-animate-time, 0.2s) ease;

  &.lu-drop-caret--open {
    transform: translateY(2px) rotate(225deg);
  }
}

.lu-drop-panel {
  position: absolute;
  top: calc(100% + 6px);
  z-index: var(--ui-z-index, 100);
  min-width: var(--lu-drop-min-width, 196px);
  padding: 6px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-drop-radius, var(--ui-radius, 4px));
  background-color: var(--ui-white, #ffffff);
  box-shadow: var(--ui-shadow-md, 0 8px 24px rgba(15, 23, 42, 0.14));
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lu-drop-panel--left {
  left: 0;
}

.lu-drop-panel--right {
  right: 0;
}

.lu-drop-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: calc(var(--ui-radius, 4px) - 1px);
  background: transparent;
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: var(--ui-list-hover, #f0f7ff);
    color: var(--ui-blue, #2a80eb);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: -2px;
  }

  &:disabled {
    opacity: var(--ui-opacity, 0.45);
    cursor: not-allowed;
  }
}

.lu-drop-item-label {
  white-space: nowrap;
}

.lu-drop-item-hint {
  font-size: 12px;
  color: var(--ui-gray, #767f90);
  font-family: var(--ui-font-mono, monospace);
}
</style>
