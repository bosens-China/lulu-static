<script setup lang="ts">
import { useId } from 'vue'
import LuIcon from '../icon/LuIcon.vue'
import type { LuIconName } from '../../utils/icons'
import type { LuSize } from '../../types'

const {
  id = '',
  label = '',
  name = '',
  type = 'text',
  size = 'md',
  placeholder = '',
  value = '',
  disabled = false,
  readonly = false,
  required = false,
  minlength,
  maxlength,
  min,
  max,
  pattern,
  patternMessage = '',
  luType = '',
  matchField = '',
  matchMessage = '',
  prefixIcon,
  suffixIcon,
  error = '',
  hint = '',
  width = '',
  ariaLabel = '',
  autocomplete = '',
  inputmode,
} = defineProps<{
  id?: string
  label?: string
  name?: string
  type?: 'text' | 'email' | 'password' | 'search' | 'url' | 'number' | 'tel'
  size?: LuSize
  placeholder?: string
  value?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  minlength?: number
  maxlength?: number
  min?: number
  max?: number
  pattern?: string
  patternMessage?: string
  luType?: string
  matchField?: string
  matchMessage?: string
  prefixIcon?: LuIconName
  suffixIcon?: LuIconName
  error?: string
  hint?: string
  width?: string
  ariaLabel?: string
  autocomplete?: string
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
}>()

defineSlots<{
  prefix?: () => unknown
  suffix?: () => unknown
}>()

const fallbackId = useId()
const descId = useId()
</script>

<template>
  <div class="lu-field" :style="width ? `width: ${width}` : undefined">
    <label v-if="label" :for="id || fallbackId" class="lu-field-label">
      <span>{{ label }}</span>
      <span v-if="required" class="lu-field-required" aria-hidden="true">*</span>
    </label>
    <div
      class="lu-input-box"
      :class="[
        `lu-input-box--${size}`,
        error ? 'lu-input-box--error' : '',
        disabled ? 'lu-input-box--disabled' : '',
      ]"
    >
      <span v-if="prefixIcon" class="lu-input-icon" aria-hidden="true">
        <LuIcon :name="prefixIcon" :size="16" />
      </span>
      <span class="lu-input-affix lu-input-prefix"><slot name="prefix" /></span>
      <input
        :id="id || fallbackId"
        class="lu-input"
        :type="type"
        :name="name || undefined"
        :value="value"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :minlength="minlength"
        :maxlength="maxlength"
        :min="min"
        :max="max"
        :pattern="pattern"
        :autocomplete="autocomplete || undefined"
        :inputmode="inputmode"
        :aria-label="ariaLabel || (!label ? placeholder || name || undefined : undefined)"
        :data-lu-label="label || ariaLabel || name || undefined"
        :data-lu-type="luType || undefined"
        :data-lu-pattern-msg="patternMessage || undefined"
        :data-lu-match="matchField || undefined"
        :data-lu-match-msg="matchMessage || undefined"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error || hint ? descId : undefined"
      />
      <span class="lu-input-affix lu-input-suffix"><slot name="suffix" /></span>
      <span v-if="suffixIcon" class="lu-input-icon" aria-hidden="true">
        <LuIcon :name="suffixIcon" :size="16" />
      </span>
    </div>
    <p v-if="error" :id="descId" class="lu-field-error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="descId" class="lu-field-hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.lu-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.lu-field-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-dark, #4c5161);
}

.lu-field-required {
  color: var(--ui-red, #eb4646);
}

.lu-input-box {
  display: flex;
  align-items: center;
  height: var(--lu-input-height, var(--ui-component-height, 40px));
  padding: 0 var(--lu-input-padding-x, 11px);
  gap: 7px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-input-radius, var(--ui-radius, 4px));
  background-color: var(--ui-white, #ffffff);
  transition:
    border-color var(--ui-animate-time, 0.2s) ease,
    box-shadow var(--ui-animate-time, 0.2s) ease;

  &:hover:not(.lu-input-box--disabled) {
    border-color: var(--ui-dark-border, #ababaf);
  }

  &:focus-within:not(.lu-input-box--disabled) {
    border-color: var(--ui-blue, #2a80eb);
    box-shadow: 0 0 0 3px var(--ui-focus-ring, rgba(42, 128, 235, 0.16));
  }
}

.lu-input-box--sm {
  height: var(--lu-input-height, calc(var(--ui-component-height, 40px) - 8px));
  padding: 0 var(--lu-input-padding-x, 9px);
}

.lu-input-box--lg {
  height: var(--lu-input-height, calc(var(--ui-component-height, 40px) + 6px));
  padding: 0 var(--lu-input-padding-x, 14px);
}

.lu-input-box--error {
  border-color: var(--ui-red, #eb4646);

  &:hover:not(.lu-input-box--disabled) {
    border-color: var(--ui-red, #eb4646);
  }

  &:focus-within:not(.lu-input-box--disabled) {
    border-color: var(--ui-red, #eb4646);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-red, #eb4646) 20%, transparent);
  }
}

.lu-input-box--disabled {
  background-color: var(--ui-disabled-bg, #f5f7fa);
  border-color: var(--ui-light-border, #ededef);
  cursor: not-allowed;
}

.lu-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: var(--ui-font, 14px);
  outline: none;

  &::placeholder {
    color: var(--ui-dark-gray, #a2a9b6);
  }

  &:disabled {
    color: var(--ui-gray, #767f90);
    cursor: not-allowed;
  }
}

.lu-input-icon {
  display: inline-flex;
  align-items: center;
  color: var(--ui-gray, #767f90);
  flex-shrink: 0;
}

.lu-input-affix {
  display: inline-flex;
  align-items: center;
  color: var(--ui-gray, #767f90);
  font-size: 13px;
  white-space: nowrap;

  &:empty {
    display: none;
  }
}

.lu-field-hint {
  margin: 0;
  font-size: 12px;
  color: var(--ui-gray, #767f90);
}

.lu-field-error {
  margin: 0;
  font-size: 12px;
  color: var(--ui-red, #eb4646);
}
</style>
