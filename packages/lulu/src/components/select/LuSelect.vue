<script setup lang="ts">
import { useId, useTemplateRef, watch } from 'vite-plugin-vue-static'
import type { LuSelectOption, LuSize } from '../../../dist/types.js'

export type { LuSelectOption }

const {
  id = '',
  label = '',
  name = '',
  size = 'md',
  options = [],
  modelValue,
  value = '',
  placeholder = '',
  disabled = false,
  required = false,
  block = false,
  width = '',
  error = '',
  hint = '',
  ariaLabel = '',
} = defineProps<{
  id?: string
  label?: string
  name?: string
  size?: LuSize
  options?: readonly LuSelectOption[]
  modelValue?: string
  value?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  block?: boolean
  width?: string
  error?: string
  hint?: string
  ariaLabel?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

const fallbackId = useId()
const descId = useId()
const selectEl = useTemplateRef<HTMLSelectElement>('selectEl')
const initialValue = modelValue ?? value

watch(
  () => modelValue,
  (nextVal) => {
    if (nextVal === undefined) {
      return
    }
    if (selectEl.value && selectEl.value.value !== nextVal) {
      selectEl.value.value = nextVal
    }
  },
  { immediate: true },
)

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement | null
  if (!target) {
    return
  }
  emit('update:modelValue', target.value)
  emit('change', target.value)
}
</script>

<template>
  <div
    class="lu-select-field"
    :class="block ? 'lu-select-field--block' : undefined"
    :style="width ? `width: ${width}` : undefined"
  >
    <label v-if="label" :for="id || fallbackId" class="lu-select-label">
      <span>{{ label }}</span>
      <span v-if="required" class="lu-select-required" aria-hidden="true">*</span>
    </label>
    <div
      class="lu-select-wrap"
      :class="[`lu-select-wrap--${size}`, error ? 'lu-select-wrap--error' : '']"
    >
      <select
        ref="selectEl"
        :id="id || fallbackId"
        class="lu-select"
        :name="name || undefined"
        :disabled="disabled"
        :required="required"
        :aria-label="ariaLabel || (!label ? placeholder || name || undefined : undefined)"
        :data-lu-label="label || ariaLabel || name || undefined"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error || hint ? descId : undefined"
        @change="handleChange"
      >
        <option v-if="placeholder" value="" :selected="initialValue === ''">{{ placeholder }}</option>
        <option
          v-for="opt in options"
          :value="opt.value"
          :disabled="opt.disabled"
          :selected="opt.value === initialValue"
        >
          {{ opt.label }}
        </option>
      </select>
      <span class="lu-select-arrow" aria-hidden="true"></span>
    </div>
    <p v-if="error" :id="descId" class="lu-select-error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="descId" class="lu-select-hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.lu-select-field {
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  max-width: 100%;
}

.lu-select-field--block {
  display: flex;
  width: 100%;
}

.lu-select-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-dark, #4c5161);
}

.lu-select-required {
  color: var(--ui-red, #eb4646);
}

.lu-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
}

.lu-select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 100%;
  height: var(--lu-select-height, var(--ui-component-height, 40px));
  padding: 0 36px 0 12px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-select-radius, var(--ui-radius, 4px));
  background-color: var(--ui-white, #ffffff);
  background-image: none;
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: var(--ui-font, 14px);
  line-height: normal;
  align-items: center;
  cursor: pointer;
  outline: none;
  box-sizing: border-box;
  transition:
    border-color var(--ui-animate-time, 0.2s) ease,
    box-shadow var(--ui-animate-time, 0.2s) ease;

  &::picker-icon {
    display: none;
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
    opacity: 0.7;
    cursor: not-allowed;
  }
}

.lu-select-wrap--sm .lu-select {
  height: var(--lu-select-height, calc(var(--ui-component-height, 40px) - 8px));
  padding: 0 30px 0 9px;
  font-size: calc(var(--ui-font, 14px) - 1px);
}

.lu-select-wrap--sm .lu-select-arrow {
  right: 10px;
  width: 7px;
  height: 7px;
}

.lu-select-wrap--lg .lu-select {
  height: var(--lu-select-height, calc(var(--ui-component-height, 40px) + 6px));
  padding: 0 38px 0 14px;
  font-size: calc(var(--ui-font, 14px) + 1px);
}

.lu-select-wrap--lg .lu-select-arrow {
  right: 14px;
}

.lu-select-wrap--error .lu-select {
  border-color: var(--ui-red, #eb4646);

  &:hover:not(:disabled) {
    border-color: var(--ui-red, #eb4646);
  }

  &:focus:not(:disabled) {
    border-color: var(--ui-red, #eb4646);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-red, #eb4646) 20%, transparent);
  }
}

.lu-select-arrow {
  position: absolute;
  right: 12px;
  width: 8px;
  height: 8px;
  border-right: 1.75px solid var(--ui-gray, #767f90);
  border-bottom: 1.75px solid var(--ui-gray, #767f90);
  transform: translateY(-2px) rotate(45deg);
  pointer-events: none;
}

.lu-select-hint {
  margin: 0;
  font-size: 12px;
  color: var(--ui-gray, #767f90);
}

.lu-select-error {
  margin: 0;
  font-size: 12px;
  color: var(--ui-red, #eb4646);
}
</style>
