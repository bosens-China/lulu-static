<script setup lang="ts">
import { ref, useId, useTemplateRef } from 'vue'
import LuButton from '../button/LuButton.vue'
import LuIcon from '../icon/LuIcon.vue'

const {
  title = '',
  description = '',
  triggerLabel = '打开气泡',
  placement = 'bottom',
  width = '280px',
  confirm = false,
  confirmText = '确定',
  cancelText = '取消',
  confirmVariant = 'primary',
} = defineProps<{
  title?: string
  description?: string
  triggerLabel?: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
  width?: string
  confirm?: boolean
  confirmText?: string
  cancelText?: string
  confirmVariant?: 'primary' | 'danger' | 'success'
}>()

const emit = defineEmits<{
  open: []
  close: []
  confirm: []
  cancel: []
}>()

defineSlots<{
  trigger?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()

const popoverId = useId()
const triggerWrap = useTemplateRef<HTMLElement>('triggerRef')
const panelEl = useTemplateRef<HTMLElement>('panelRef')
const isOpen = ref(false)

let positionListenersAttached = false

function placePanel() {
  const trigger = triggerWrap.value
  const panel = panelEl.value
  if (!trigger || !panel || typeof window === 'undefined') {
    return
  }
  const rect = trigger.getBoundingClientRect()
  const panelRect = panel.getBoundingClientRect()
  const gap = 8
  const pad = 8
  const vw = window.innerWidth
  const vh = window.innerHeight

  let resolved = placement
  if (resolved === 'bottom' && rect.bottom + gap + panelRect.height + pad > vh && rect.top > vh - rect.bottom) {
    resolved = 'top'
  } else if (resolved === 'top' && rect.top - gap - panelRect.height < pad && vh - rect.bottom > rect.top) {
    resolved = 'bottom'
  } else if (resolved === 'left' && rect.left - gap - panelRect.width < pad && vw - rect.right > rect.left) {
    resolved = 'right'
  } else if (resolved === 'right' && rect.right + gap + panelRect.width + pad > vw && rect.left > vw - rect.right) {
    resolved = 'left'
  }

  let top = rect.bottom + gap
  let left = rect.left + rect.width / 2 - panelRect.width / 2

  if (resolved === 'top') {
    top = rect.top - panelRect.height - gap
  } else if (resolved === 'left') {
    top = rect.top + rect.height / 2 - panelRect.height / 2
    left = rect.left - panelRect.width - gap
  } else if (resolved === 'right') {
    top = rect.top + rect.height / 2 - panelRect.height / 2
    left = rect.right + gap
  }

  const maxLeft = Math.max(pad, vw - panelRect.width - pad)
  const maxTop = Math.max(pad, vh - panelRect.height - pad)
  panel.style.left = `${Math.min(Math.max(pad, left), maxLeft)}px`
  panel.style.top = `${Math.min(Math.max(pad, top), maxTop)}px`
}

function attachPositionListeners() {
  if (positionListenersAttached || typeof window === 'undefined') {
    return
  }
  positionListenersAttached = true
  window.addEventListener('scroll', placePanel, true)
  window.addEventListener('resize', placePanel)
}

function detachPositionListeners() {
  if (!positionListenersAttached || typeof window === 'undefined') {
    return
  }
  positionListenersAttached = false
  window.removeEventListener('scroll', placePanel, true)
  window.removeEventListener('resize', placePanel)
}

function togglePopover() {
  const panel = panelEl.value as (HTMLElement & { showPopover?: () => void; hidePopover?: () => void }) | null
  if (!panel) {
    return
  }
  if (isOpen.value) {
    panel.hidePopover?.()
    return
  }
  panel.showPopover?.()
  placePanel()
}

function onNativeToggle(event: Event) {
  const nextState = (event as Event & { newState?: string }).newState
  const opened = nextState === 'open'
  isOpen.value = opened
  if (opened) {
    placePanel()
    attachPositionListeners()
    emit('open')
  } else {
    detachPositionListeners()
    emit('close')
  }
}

function handleCancel() {
  const panel = panelEl.value as (HTMLElement & { hidePopover?: () => void }) | null
  detachPositionListeners()
  panel?.hidePopover?.()
  emit('cancel')
}

function handleConfirm() {
  const panel = panelEl.value as (HTMLElement & { hidePopover?: () => void }) | null
  detachPositionListeners()
  panel?.hidePopover?.()
  emit('confirm')
}
</script>

<template>
  <span class="lu-popover-host">
    <span ref="triggerRef" class="lu-popover-trigger" @click="togglePopover">
      <slot name="trigger">
        <LuButton
          :aria-expanded="isOpen ? 'true' : 'false'"
          :aria-controls="popoverId"
        >
          {{ triggerLabel }}
        </LuButton>
      </slot>
    </span>

    <div
      :id="popoverId"
      ref="panelRef"
      popover="auto"
      class="lu-popover-panel"
      :style="`width: ${width}`"
      @toggle="onNativeToggle"
    >
      <div v-if="title || confirm" class="lu-popover-head">
        <LuIcon
          v-if="confirm"
          :name="confirmVariant === 'danger' ? 'alert-triangle' : 'info'"
          :size="16"
          :class="confirmVariant === 'danger' ? 'lu-popover-icon--danger' : 'lu-popover-icon--info'"
        />
        <span class="lu-popover-title">{{ title || '确认操作' }}</span>
      </div>

      <p v-if="description" class="lu-popover-desc">{{ description }}</p>

      <div class="lu-popover-body">
        <slot />
      </div>

      <div v-if="confirm" class="lu-popover-footer">
        <slot name="footer">
          <LuButton variant="default" size="sm" @click="handleCancel">{{ cancelText }}</LuButton>
          <LuButton :variant="confirmVariant" size="sm" @click="handleConfirm">{{ confirmText }}</LuButton>
        </slot>
      </div>
    </div>
  </span>
</template>

<style scoped>
.lu-popover-host {
  display: inline-flex;
  align-items: center;
}

.lu-popover-trigger {
  display: inline-flex;
  align-items: center;
}

.lu-popover-panel {
  position: fixed;
  margin: 0;
  padding: var(--lu-popover-padding, 14px 16px);
  max-width: calc(100vw - 16px);
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-popover-radius, calc(var(--ui-radius, 4px) + 2px));
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  box-shadow: var(--ui-shadow-md, 0 8px 24px rgba(0, 0, 0, 0.14));
  z-index: var(--ui-z-popover, var(--ui-z-index, 100));
}

.lu-popover-panel:popover-open {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lu-popover-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lu-popover-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-heading, #1e2433);
}

.lu-popover-icon--danger {
  color: var(--ui-red, #eb4646);
}

.lu-popover-icon--info {
  color: var(--ui-blue, #2a80eb);
}

.lu-popover-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--ui-gray, #767f90);
}

.lu-popover-body {
  font-size: 13.5px;
  line-height: 1.6;
}

.lu-popover-body:empty {
  display: none;
}

.lu-popover-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
}
</style>
