<script setup lang="ts">
import { ref, useId, useTemplateRef, watch, watchEffect } from 'vite-plugin-vue-static'
import LuIcon from '../icon/LuIcon.vue'
import type { LuSegmentedOption, LuSize } from '../../../dist/types.js'

export type { LuSegmentedOption }

const {
  options = [],
  modelValue,
  defaultValue = '',
  name = '',
  size = 'md',
  block = false,
  disabled = false,
  ariaLabel = '分段选项',
} = defineProps<{
  options?: readonly LuSegmentedOption[]
  modelValue?: string
  defaultValue?: string
  name?: string
  size?: LuSize
  block?: boolean
  disabled?: boolean
  ariaLabel?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

const groupId = useId()
const rootEl = useTemplateRef<HTMLDivElement>('rootEl')
const initialValue = modelValue ?? (defaultValue || options[0]?.value || '')
const activeValue = ref(initialValue)

function syncRadioChecked(val: string) {
  const inputs = rootEl.value?.querySelectorAll<HTMLInputElement>('input[type="radio"]')
  inputs?.forEach((input) => {
    input.checked = input.value === val
  })
}

watchEffect(() => {
  if (!rootEl.value) {
    return
  }
  syncRadioChecked(activeValue.value)
})

watch(
  () => modelValue,
  (nextVal) => {
    if (nextVal === undefined) {
      return
    }
    const matched = options.find((opt) => opt.value === nextVal && !opt.disabled)
    if (!matched) {
      return
    }
    if (nextVal !== activeValue.value) {
      activeValue.value = nextVal
    }
    syncRadioChecked(nextVal)
  },
  { immediate: true },
)

watchEffect((onCleanup) => {
  const form = rootEl.value?.querySelector<HTMLInputElement>('input')?.form ?? rootEl.value?.closest('form')
  if (!form) {
    return
  }
  const onFormReset = () => {
    activeValue.value = modelValue ?? initialValue
    queueMicrotask(() => {
      syncRadioChecked(activeValue.value)
    })
  }
  form.addEventListener('reset', onFormReset)
  onCleanup(() => {
    form.removeEventListener('reset', onFormReset)
  })
})

function selectOption(val: string, isOptDisabled?: boolean) {
  if (disabled || isOptDisabled) {
    return
  }
  activeValue.value = val
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<template>
  <div
    ref="rootEl"
    class="lu-segmented"
    :class="[
      `lu-segmented--${size}`,
      block ? 'lu-segmented--block' : '',
      disabled ? 'lu-segmented--disabled' : '',
    ]"
    role="radiogroup"
    :aria-label="ariaLabel"
  >
    <label
      v-for="opt in options"
      :key="opt.value"
      class="lu-segmented-item"
      :class="{
        'lu-segmented-item--active': activeValue === opt.value,
        'lu-segmented-item--disabled': disabled || opt.disabled,
      }"
    >
      <input
        type="radio"
        class="lu-segmented-input"
        :name="name || `lu-seg-${groupId}`"
        :value="opt.value"
        :checked="opt.value === initialValue"
        :disabled="disabled || opt.disabled"
        @change="selectOption(opt.value, opt.disabled)"
      />
      <LuIcon v-if="opt.icon" :name="opt.icon" :size="size === 'sm' ? 13 : 15" />
      <span class="lu-segmented-label">{{ opt.label }}</span>
    </label>
  </div>
</template>

<style scoped>
.lu-segmented {
  display: inline-flex;
  align-items: stretch;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: calc(var(--lu-segmented-radius, var(--ui-radius, 4px)) + 2px);
  background-color: var(--ui-light, #f7f9fa);
  max-width: 100%;
}

.lu-segmented--block {
  display: flex;
  width: 100%;
}

.lu-segmented--disabled {
  opacity: var(--ui-opacity, 0.45);
}

.lu-segmented-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: calc(var(--ui-component-height, 40px) - 8px);
  padding: 0 12px;
  border-radius: var(--lu-segmented-radius, var(--ui-radius, 4px));
  font-size: calc(var(--ui-font, 14px) - 0.5px);
  font-weight: 500;
  color: var(--ui-gray, #767f90);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    background-color var(--ui-animate-time, 0.2s) ease,
    color var(--ui-animate-time, 0.2s) ease,
    box-shadow var(--ui-animate-time, 0.2s) ease;

  &:hover:not(.lu-segmented-item--disabled) {
    color: var(--ui-heading, #1e2433);
  }

  &:has(.lu-segmented-input:focus-visible) {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 1px;
  }
}

.lu-segmented--block .lu-segmented-item {
  flex: 1 1 0;
}

.lu-segmented--sm .lu-segmented-item {
  height: calc(var(--ui-component-height, 40px) - 14px);
  padding: 0 10px;
  font-size: 12.5px;
}

.lu-segmented--lg .lu-segmented-item {
  height: calc(var(--ui-component-height, 40px) - 2px);
  padding: 0 16px;
  font-size: 14.5px;
}

.lu-segmented-item--active,
.lu-segmented-item:has(.lu-segmented-input:checked) {
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-heading, #1e2433);
  font-weight: 600;
  box-shadow: var(--ui-shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.08));
}

.lu-segmented-item--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.lu-segmented--disabled .lu-segmented-item--disabled {
  opacity: 1;
}

.lu-segmented-input {
  position: absolute;
  inset: 0;
  opacity: 0;
  margin: 0;
  cursor: inherit;
}

.lu-segmented-label {
  white-space: nowrap;
}
</style>
