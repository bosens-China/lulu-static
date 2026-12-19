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
const triggerWrapEl = useTemplateRef<HTMLSpanElement>('triggerWrap')
const panelEl = useTemplateRef<HTMLDivElement>('dropPanel')
const open = ref(false)
const ariaExpanded = computed(() => (open.value ? 'true' : 'false'))

let positionListenersAttached = false
let wasOpenOnPress = false

function isTriggerDisabled(event?: Event): boolean {
  const target = event?.target instanceof Element ? event.target : null
  if (target?.closest('[disabled], [aria-disabled="true"]')) return true
  const current = event?.currentTarget instanceof Element ? event.currentTarget : null
  if (!current?.querySelector('[disabled], [aria-disabled="true"]')) return false
  return !target?.closest(
    'button:not([disabled]):not([aria-disabled="true"]), a[href]:not([aria-disabled="true"]), [role="button"]:not([aria-disabled="true"])',
  )
}

function getEnabledItems(): HTMLElement[] {
  return panelEl.value
    ? Array.from(panelEl.value.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)'))
    : []
}

function focusTrigger() {
  triggerWrapEl.value?.querySelector<HTMLElement>('button, a, [tabindex]')?.focus()
}

function focusMenuIndex(index: number) {
  const list = getEnabledItems()
  if (list.length === 0) return
  const safe = index < 0 ? list.length - 1 : ((index % list.length) + list.length) % list.length
  list[safe]?.focus()
}

function placePanel() {
  const trigger = triggerWrapEl.value
  const panel = panelEl.value
  if (!trigger || !panel || typeof window === 'undefined') return
  const rect = trigger.getBoundingClientRect()
  const panelRect = panel.getBoundingClientRect()
  const gap = 6
  const pad = 8
  const vw = window.innerWidth
  const vh = window.innerHeight
  let top = rect.bottom + gap
  if (rect.bottom + gap + panelRect.height + pad > vh && rect.top > vh - rect.bottom) {
    top = rect.top - panelRect.height - gap
  }
  const left = align === 'right' ? rect.right - panelRect.width : rect.left
  const maxLeft = Math.max(pad, vw - panelRect.width - pad)
  const maxTop = Math.max(pad, vh - panelRect.height - pad)
  panel.style.left = `${Math.min(Math.max(pad, left), maxLeft)}px`
  panel.style.top = `${Math.min(Math.max(pad, top), maxTop)}px`
}

function attachPositionListeners() {
  if (positionListenersAttached || typeof window === 'undefined') return
  positionListenersAttached = true
  window.addEventListener('scroll', placePanel, true)
  window.addEventListener('resize', placePanel)
}

function detachPositionListeners() {
  if (!positionListenersAttached || typeof window === 'undefined') return
  positionListenersAttached = false
  window.removeEventListener('scroll', placePanel, true)
  window.removeEventListener('resize', placePanel)
}

function openDrop() {
  const panel = panelEl.value as (HTMLDivElement & { showPopover?: () => void }) | null
  if (!panel) return
  wasOpenOnPress = false
  if (typeof panel.showPopover === 'function') {
    try {
      if (!panel.matches(':popover-open')) panel.showPopover()
    } catch {
      open.value = true
    }
    placePanel()
  } else {
    open.value = true
    placePanel()
    attachPositionListeners()
  }
}

function closeDrop() {
  const panel = panelEl.value as (HTMLDivElement & { hidePopover?: () => void }) | null
  detachPositionListeners()
  if (panel && typeof panel.hidePopover === 'function') {
    try {
      if (panel.matches(':popover-open')) panel.hidePopover()
    } catch {
      // Ignore if already dismissed
    }
  }
  open.value = false
}

function onTriggerPointerDown() {
  wasOpenOnPress = Boolean(open.value || panelEl.value?.matches(':popover-open'))
}

function toggleDrop(event?: Event) {
  if (isTriggerDisabled(event)) {
    wasOpenOnPress = false
    return
  }
  if (wasOpenOnPress) {
    wasOpenOnPress = false
    closeDrop()
    return
  }
  if (open.value) closeDrop()
  else openDrop()
}

function onNativeToggle(event: Event) {
  const opened = (event as Event & { newState?: string }).newState === 'open'
  open.value = opened
  if (opened) {
    placePanel()
    attachPositionListeners()
  } else {
    detachPositionListeners()
  }
}

function handleKeydown(event: KeyboardEvent) {
  wasOpenOnPress = false
  if (!open.value) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (isTriggerDisabled(event)) return
      event.preventDefault()
      openDrop()
      const targetIndex = event.key === 'ArrowUp' ? -1 : 0
      queueMicrotask(() => { focusMenuIndex(targetIndex) })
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
  if (list.length === 0) return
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
</script>

<template>
  <div class="lu-drop" @keydown="handleKeydown">
    <span
      ref="triggerWrap"
      class="lu-drop-trigger-wrap"
      @pointerdown="onTriggerPointerDown"
      @click="toggleDrop"
    >
      <slot name="trigger">
        <button
          type="button"
          :class="['lu-drop-trigger', `lu-drop-trigger--${size}`]"
          :aria-expanded="ariaExpanded"
          aria-haspopup="menu"
          :aria-controls="menuId"
        >
          <span>{{ triggerLabel }}</span>
          <span class="lu-drop-caret" :class="{ 'lu-drop-caret--open': open }" aria-hidden="true"></span>
        </button>
      </slot>
    </span>

    <div
      :id="menuId"
      ref="dropPanel"
      popover="auto"
      role="menu"
      :class="['lu-drop-panel', `lu-drop-panel--${align}`]"
      @toggle="onNativeToggle"
    >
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
  position: fixed;
  margin: 0;
  z-index: var(--ui-z-popover, var(--ui-z-index, 100));
  min-width: var(--lu-drop-min-width, 196px);
  max-width: calc(100vw - 16px);
  max-height: calc(100dvh - 16px);
  overflow-y: auto;
  padding: 6px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-drop-radius, var(--ui-radius, 4px));
  background-color: var(--ui-white, #ffffff);
  box-shadow: var(--ui-shadow-md, 0 8px 24px rgba(15, 23, 42, 0.14));
}

.lu-drop-panel:popover-open {
  display: flex;
  flex-direction: column;
  gap: 2px;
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
