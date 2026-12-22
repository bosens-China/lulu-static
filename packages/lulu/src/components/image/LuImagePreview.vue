<script setup lang="ts">
import { ref, useTemplateRef } from 'vite-plugin-vue-static'
import LuIcon from '../icon/LuIcon.vue'

const {
  src,
  alt = '',
  caption = '',
  aspectRatio = 'auto',
  fit = 'cover',
  height = '',
  loading = 'lazy',
} = defineProps<{
  src: string
  alt?: string
  caption?: string
  aspectRatio?: string
  fit?: 'cover' | 'contain'
  height?: string
  loading?: 'lazy' | 'eager'
}>()

const dialogEl = useTemplateRef<HTMLDialogElement>('dialogEl')
let backdropPressStarted = false

const MIN_SCALE = 0.5
const MAX_SCALE = 4
const KEY_STEP = 1.25
const scale = ref(1)
const offsetX = ref(0)
const offsetY = ref(0)
const dragging = ref(false)
let dragLastX = 0
let dragLastY = 0

function resetZoom() {
  scale.value = 1
  offsetX.value = 0
  offsetY.value = 0
  dragging.value = false
}

function setScale(next: number) {
  const clamped = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(next * 100) / 100))
  scale.value = clamped
  if (clamped <= 1) {
    offsetX.value = 0
    offsetY.value = 0
  }
}

function handleWheel(event: WheelEvent) {
  // Delta-based smooth step: a classic mouse notch (~100) is ~18%, trackpads scale proportionally.
  const delta = Math.max(-120, Math.min(120, event.deltaY))
  setScale(scale.value * Math.exp(-delta * 0.002))
}

function zoomIn() {
  setScale(scale.value * KEY_STEP)
}

function zoomOut() {
  setScale(scale.value / KEY_STEP)
}

function toggleZoom() {
  if (scale.value === 1) {
    setScale(2)
  } else {
    resetZoom()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === '+' || event.key === '=') {
    event.preventDefault()
    zoomIn()
  } else if (event.key === '-' || event.key === '_') {
    event.preventDefault()
    zoomOut()
  } else if (event.key === '0') {
    event.preventDefault()
    resetZoom()
  }
}

function handlePanStart(event: PointerEvent) {
  if (scale.value <= 1 || event.button !== 0) {
    return
  }
  event.preventDefault()
  dragging.value = true
  dragLastX = event.clientX
  dragLastY = event.clientY
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}

function handlePanMove(event: PointerEvent) {
  if (!dragging.value) {
    return
  }
  offsetX.value += event.clientX - dragLastX
  offsetY.value += event.clientY - dragLastY
  dragLastX = event.clientX
  dragLastY = event.clientY
}

function handlePanEnd() {
  dragging.value = false
}

function openPreview() {
  const dialog = dialogEl.value
  if (dialog && !dialog.open) {
    backdropPressStarted = false
    resetZoom()
    dialog.showModal()
  }
}

function closePreview() {
  const dialog = dialogEl.value
  if (dialog?.open) {
    dialog.close()
  }
}

function handleBackdropPointerDown(event: PointerEvent) {
  backdropPressStarted = event.target === dialogEl.value
}

function handleBackdropClick(event: MouseEvent) {
  const shouldClose = backdropPressStarted && event.target === dialogEl.value
  backdropPressStarted = false
  if (shouldClose) {
    closePreview()
  }
}
</script>

<template>
  <button
    type="button"
    class="lu-image-frame lu-image-trigger"
    :style="[aspectRatio && aspectRatio !== 'auto' ? `aspect-ratio: ${aspectRatio}` : '', height ? `height: ${height}` : ''].filter(Boolean).join('; ') || undefined"
    :aria-label="alt ? `放大预览：${alt}` : caption ? `放大预览：${caption}` : '放大预览图片'"
    @click="openPreview"
  >
    <img
      class="lu-image-img"
      :class="fit === 'contain' ? 'lu-image-img--contain' : undefined"
      :src="src"
      :alt="alt"
      :loading="loading"
    />
    <span class="lu-image-zoom-hint" aria-hidden="true">
      <LuIcon name="eye" :size="16" />
    </span>
  </button>

  <dialog
    ref="dialogEl"
    class="lu-image-dialog"
    :aria-label="alt || caption || '图片预览'"
    @pointerdown="handleBackdropPointerDown"
    @click="handleBackdropClick"
    @wheel.prevent="handleWheel"
    @keydown="handleKeydown"
    @close="resetZoom"
  >
    <button
      type="button"
      class="lu-image-dialog-close"
      aria-label="关闭图片预览"
      @click="closePreview"
    >
      <LuIcon name="x" :size="18" />
    </button>
    <figure class="lu-image-dialog-figure">
      <img
        class="lu-image-dialog-img"
        :class="[scale > 1 ? 'lu-image-dialog-img--pan' : '', dragging ? 'lu-image-dialog-img--dragging' : ''].filter(Boolean).join(' ') || undefined"
        :style="`transform: translate(${offsetX}px, ${offsetY}px) scale(${scale})`"
        :src="src"
        :alt="alt || caption"
        @dblclick="toggleZoom"
        @pointerdown="handlePanStart"
        @pointermove="handlePanMove"
        @pointerup="handlePanEnd"
        @pointercancel="handlePanEnd"
      />
      <figcaption v-if="caption || alt" class="lu-image-dialog-caption">
        {{ caption || alt }}
      </figcaption>
    </figure>
    <div class="lu-image-dialog-toolbar" role="toolbar" aria-label="图片缩放">
      <button type="button" class="lu-image-dialog-tool" aria-label="缩小" :disabled="scale <= 0.5" @click="zoomOut">−</button>
      <output class="lu-image-dialog-zoom" aria-live="polite">{{ Math.round(scale * 100) }}%</output>
      <button type="button" class="lu-image-dialog-tool" aria-label="放大" :disabled="scale >= 4" @click="zoomIn">+</button>
      <button type="button" class="lu-image-dialog-tool lu-image-dialog-tool--reset" aria-label="重置为 100%" :disabled="scale === 1" @click="resetZoom">1:1</button>
    </div>
  </dialog>
</template>

<style scoped>
.lu-image-frame {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--lu-image-border, var(--ui-light-border, #ededef));
  border-radius: var(--lu-image-radius, calc(var(--ui-radius, 4px) + 2px));
  background-color: var(--ui-light, #f7f9fa);
  overflow: hidden;
}

.lu-image-trigger {
  cursor: zoom-in;
  font: inherit;
  text-align: left;

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 2px;
  }

  &:hover .lu-image-zoom-hint,
  &:focus-visible .lu-image-zoom-hint {
    opacity: 1;
  }
}

.lu-image-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lu-image-img--contain {
  object-fit: contain;
}

.lu-image-zoom-hint {
  position: absolute;
  right: 10px;
  bottom: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background-color: rgba(9, 9, 11, 0.65);
  color: #fafafa;
  opacity: 0;
  transition: opacity var(--ui-animate-time, 0.2s) ease;
  pointer-events: none;
}

.lu-image-dialog {
  position: fixed;
  margin: auto;
  padding: 0;
  max-width: min(92vw, 1200px);
  max-height: 92dvh;
  border: 0;
  background: transparent;
  overflow: visible;

  &::backdrop {
    background-color: var(--ui-backdrop, rgba(9, 9, 11, 0.72));
    backdrop-filter: blur(4px);
  }
}

.lu-image-dialog-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.lu-image-dialog-img {
  display: block;
  max-width: min(92vw, 1200px);
  max-height: calc(92dvh - 56px);
  border-radius: var(--lu-image-radius, calc(var(--ui-radius, 4px) + 4px));
  box-shadow: var(--ui-shadow-md, 0 12px 36px rgba(0, 0, 0, 0.5));
  background-color: var(--ui-white, #ffffff);
  cursor: zoom-in;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
  transform-origin: center center;
  transition: transform 0.12s ease-out;
}

.lu-image-dialog-img--pan {
  cursor: grab;
}

.lu-image-dialog-img--dragging {
  cursor: grabbing;
  transition: none;
}

.lu-image-dialog-caption {
  padding: 4px 12px;
  border-radius: 999px;
  background-color: rgba(9, 9, 11, 0.72);
  color: #fafafa;
  font-size: 13px;
}

.lu-image-dialog-toolbar {
  position: fixed;
  bottom: 20px;
  left: 50%;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  transform: translateX(-50%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  background-color: rgba(9, 9, 11, 0.72);
  color: #fafafa;
  backdrop-filter: blur(8px);
}

.lu-image-dialog-tool {
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: rgba(255, 255, 255, 0.16);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 1px;
  }
}

.lu-image-dialog-tool--reset {
  font-size: 12px;
  font-weight: 600;
}

.lu-image-dialog-zoom {
  min-width: 48px;
  text-align: center;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.lu-image-dialog-close {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  background-color: rgba(9, 9, 11, 0.65);
  color: #fafafa;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 2px;
  }
}
</style>
