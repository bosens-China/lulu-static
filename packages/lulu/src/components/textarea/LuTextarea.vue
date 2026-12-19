<script setup lang="ts">
import { useId } from 'vue'
import type { LuSize } from '../../types'

const {
  id = '',
  label = '',
  name = '',
  size = 'md',
  placeholder = '',
  value = '',
  rows = 4,
  maxlength,
  disabled = false,
  readonly = false,
  required = false,
  error = '',
  hint = '',
  ariaLabel = '',
} = defineProps<{
  id?: string
  label?: string
  name?: string
  size?: LuSize
  placeholder?: string
  value?: string
  rows?: number
  maxlength?: number
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  hint?: string
  ariaLabel?: string
}>()

const fallbackId = useId()
const descId = useId()
</script>

<template>
  <div class="lu-textarea-field">
    <div v-if="label || maxlength" class="lu-textarea-top">
      <label v-if="label" :for="id || fallbackId" class="lu-textarea-label">
        <span>{{ label }}</span>
        <span v-if="required" class="lu-textarea-required" aria-hidden="true">*</span>
      </label>
      <span v-if="maxlength" class="lu-textarea-limit">上限 {{ maxlength }} 字</span>
    </div>
    <textarea
      :id="id || fallbackId"
      class="lu-textarea"
      :class="[`lu-textarea--${size}`, error ? 'lu-textarea--error' : '']"
      :name="name || undefined"
      :rows="rows"
      :maxlength="maxlength"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :aria-label="ariaLabel || (!label ? placeholder || name || undefined : undefined)"
      :data-lu-label="label || ariaLabel || name || undefined"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error || hint ? descId : undefined"
      >{{ value }}</textarea
    >
    <p v-if="error" :id="descId" class="lu-textarea-error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="descId" class="lu-textarea-hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.lu-textarea-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.lu-textarea-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.lu-textarea-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-dark, #4c5161);
}

.lu-textarea-required {
  color: var(--ui-red, #eb4646);
}

.lu-textarea-limit {
  margin-left: auto;
  font-size: 12px;
  color: var(--ui-gray, #767f90);
  font-family: var(--ui-font-mono, monospace);
  font-variant-numeric: tabular-nums;
}

.lu-textarea {
  width: 100%;
  padding: var(--lu-textarea-padding, 10px 12px);
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-textarea-radius, var(--ui-radius, 4px));
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: var(--ui-font, 14px);
  line-height: 1.55;
  resize: vertical;
  outline: none;
  box-sizing: border-box;
  transition:
    border-color var(--ui-animate-time, 0.2s) ease,
    box-shadow var(--ui-animate-time, 0.2s) ease;

  &::placeholder {
    color: var(--ui-dark-gray, #a2a9b6);
  }

  &:hover:not(:disabled) {
    border-color: var(--ui-dark-border, #ababaf);
  }

  &:focus:not(:disabled) {
    border-color: var(--ui-blue, #2a80eb);
    box-shadow: 0 0 0 3px var(--ui-focus-ring, rgba(42, 128, 235, 0.16));
  }

  &:disabled {
    background-color: var(--ui-disabled-bg, #f5f7fa);
    opacity: 0.72;
    cursor: not-allowed;
  }
}

.lu-textarea--sm {
  padding: var(--lu-textarea-padding, 7px 10px);
  font-size: calc(var(--ui-font, 14px) - 1px);
}

.lu-textarea--lg {
  padding: var(--lu-textarea-padding, 12px 14px);
  font-size: calc(var(--ui-font, 14px) + 1px);
}

.lu-textarea--error {
  border-color: var(--ui-red, #eb4646);

  &:hover:not(:disabled) {
    border-color: var(--ui-red, #eb4646);
  }

  &:focus:not(:disabled) {
    border-color: var(--ui-red, #eb4646);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-red, #eb4646) 20%, transparent);
  }
}

.lu-textarea-hint {
  margin: 0;
  font-size: 12px;
  color: var(--ui-gray, #767f90);
}

.lu-textarea-error {
  margin: 0;
  font-size: 12px;
  color: var(--ui-red, #eb4646);
}
</style>
