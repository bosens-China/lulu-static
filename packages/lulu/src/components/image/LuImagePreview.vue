<script setup lang="ts">
import { useTemplateRef } from 'vite-plugin-vue-static'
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

function openPreview() {
  const dialog = dialogEl.value
  if (dialog && !dialog.open) {
    backdropPressStarted = false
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
      <img class="lu-image-dialog-img" :src="src" :alt="alt || caption" />
      <figcaption v-if="caption || alt" class="lu-image-dialog-caption">
        {{ caption || alt }}
      </figcaption>
    </figure>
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
}

.lu-image-dialog-caption {
  padding: 4px 12px;
  border-radius: 999px;
  background-color: rgba(9, 9, 11, 0.72);
  color: #fafafa;
  font-size: 13px;
}

.lu-image-dialog-close {
  position: fixed;
  top: 16px;
  right: 16px;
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
