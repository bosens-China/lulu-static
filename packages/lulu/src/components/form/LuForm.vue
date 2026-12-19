<script setup lang="ts">
import { ref, useTemplateRef } from 'vite-plugin-vue-static'
import LuButton from '../button/LuButton.vue'
import {
  validateFieldValue,
  type FieldValidationResult,
  type FieldValidationRule,
  type FormFieldValue,
} from '../../../dist/utils/validate.js'

const {
  validateOn = 'blur',
  submitText = '提交表单',
  resetText = '重置',
  showReset = true,
  showActions = true,
  showSummary = true,
} = defineProps<{
  validateOn?: 'blur' | 'input' | 'submit'
  submitText?: string
  resetText?: string
  showReset?: boolean
  showActions?: boolean
  showSummary?: boolean
}>()

const emit = defineEmits<{
  validSubmit: [values: Record<string, FormFieldValue>]
  invalidSubmit: [message: string, errors: Record<string, string>]
  reset: []
}>()

defineSlots<{
  default?: () => unknown
  actions?: () => unknown
}>()

const formEl = useTemplateRef<HTMLFormElement>('formEl')
const errorTip = ref('')
const dirtyFields = new Set<string>()
const CONTROL_SELECTOR =
  'input[name]:not(:disabled), textarea[name]:not(:disabled), select[name]:not(:disabled)'

type FormControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

function isFormControl(el: EventTarget | null): el is FormControl {
  return (
    el instanceof HTMLInputElement ||
    el instanceof HTMLTextAreaElement ||
    el instanceof HTMLSelectElement
  )
}

function collectValues(form: HTMLFormElement): Record<string, FormFieldValue> {
  const values: Record<string, FormFieldValue> = {}
  const checkboxCountByName = new Map<string, number>()
  const controls = Array.from(form.querySelectorAll<FormControl>(CONTROL_SELECTOR))

  for (const el of controls) {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      checkboxCountByName.set(el.name, (checkboxCountByName.get(el.name) ?? 0) + 1)
    }
  }

  for (const el of controls) {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      const isGroup =
        (checkboxCountByName.get(el.name) ?? 1) > 1 || Boolean(el.closest('.lu-checkbox-group'))
      if (isGroup) {
        const list = Array.isArray(values[el.name]) ? [...(values[el.name] as string[])] : []
        if (el.checked) {
          list.push(el.value)
        }
        values[el.name] = list
      } else {
        values[el.name] = el.checked
      }
    } else if (el instanceof HTMLInputElement && el.type === 'radio') {
      if (el.checked) {
        values[el.name] = el.value
      } else if (!(el.name in values)) {
        values[el.name] = ''
      }
    } else if (
      el instanceof HTMLTextAreaElement ||
      (el instanceof HTMLInputElement && el.type === 'password')
    ) {
      values[el.name] = el.value
    } else {
      values[el.name] = el.value.trim()
    }
  }
  return values
}

function renderControlInlineError(control: FormControl, message: string) {
  const host =
    control.closest(
      '.lu-field, .lu-textarea-field, .lu-select-field, .lu-switch-field, .lu-checkbox-group, .lu-radio-group, .lu-form-item-control, .lu-form-item',
    ) ?? control.parentElement
  if (!host) {
    return
  }
  const isGroupInput =
    control instanceof HTMLInputElement && (control.type === 'checkbox' || control.type === 'radio')
  const targets: HTMLElement[] =
    isGroupInput && control.name && formEl.value
      ? Array.from(
          formEl.value.querySelectorAll<HTMLInputElement>(`input[type="${control.type}"]`),
        ).filter((el) => el.name === control.name)
      : [control]
  const switchBtn = control.classList.contains('lu-switch-native')
    ? control.closest('.lu-switch-wrap')?.querySelector<HTMLElement>('[role="switch"]')
    : null
  if (switchBtn) {
    targets.push(switchBtn)
  }

  if (message) {
    for (const target of targets) {
      target.setAttribute('aria-invalid', 'true')
    }
  } else {
    for (const target of targets) {
      target.removeAttribute('aria-invalid')
    }
  }

  let msgEl = host.querySelector<HTMLParagraphElement>(':scope > .lu-form-inline-err')
  if (!message) {
    msgEl?.remove()
    return
  }
  if (!msgEl) {
    msgEl = document.createElement('p')
    msgEl.className = 'lu-form-inline-err'
    msgEl.setAttribute('role', 'alert')
    host.appendChild(msgEl)
  }
  msgEl.textContent = message
}

function buildRuleForControl(control: FormControl): FieldValidationRule {
  const label = control.dataset.luLabel || control.name || '当前项'
  const luType = control.dataset.luType as FieldValidationRule['type'] | undefined
  const inferredType =
    luType ||
    (control instanceof HTMLInputElement &&
    (control.type === 'email' || control.type === 'url' || control.type === 'number')
      ? control.type
      : undefined)
  const minLenAttr = control.getAttribute('minlength')
  const maxLenAttr = control.getAttribute('maxlength')
  const minAttr = control.getAttribute('min')
  const maxAttr = control.getAttribute('max')
  const groupHost = control.closest<HTMLElement>(
    '[data-lu-min-checked], [data-lu-required], .lu-checkbox-group, .lu-radio-group',
  )
  const minCheckedAttr = groupHost?.dataset.luMinChecked

  return {
    name: control.name,
    label: groupHost?.dataset.luLabel || label,
    required: control.required || Boolean(groupHost?.hasAttribute('data-lu-required')),
    minLength: minLenAttr ? Number(minLenAttr) : undefined,
    maxLength: maxLenAttr ? Number(maxLenAttr) : undefined,
    type: inferredType,
    min: minAttr ? Number(minAttr) : undefined,
    max: maxAttr ? Number(maxAttr) : undefined,
    pattern: control.getAttribute('pattern') || undefined,
    patternMessage: control.dataset.luPatternMsg || undefined,
    matchField: control.dataset.luMatch || undefined,
    matchMessage: control.dataset.luMatchMsg || undefined,
    minChecked: minCheckedAttr ? Number(minCheckedAttr) : undefined,
    preserveWhitespace:
      control instanceof HTMLTextAreaElement ||
      (control instanceof HTMLInputElement && control.type === 'password'),
  }
}

function validateControl(
  control: FormControl,
  values: Record<string, FormFieldValue>,
): FieldValidationResult {
  const rule = buildRuleForControl(control)
  const res = validateFieldValue(values[control.name] ?? '', rule, values)
  renderControlInlineError(control, res.valid ? '' : res.message)
  return res
}

function handleFieldBlur(event: Event) {
  if (validateOn === 'submit') {
    return
  }
  const form = formEl.value
  if (!form || !isFormControl(event.target) || !event.target.name || event.target.disabled) {
    return
  }
  dirtyFields.add(event.target.name)
  validateControl(event.target, collectValues(form))
}

function handleFieldInput(event: Event) {
  const form = formEl.value
  if (!form || !isFormControl(event.target) || !event.target.name || event.target.disabled) {
    return
  }
  if (validateOn === 'input' || dirtyFields.has(event.target.name)) {
    const values = collectValues(form)
    const targetName = event.target.name
    validateControl(event.target, values)
    form.querySelectorAll<HTMLElement>('[data-lu-match]').forEach((dep) => {
      if (
        isFormControl(dep) &&
        !dep.disabled &&
        dep.dataset.luMatch === targetName &&
        dep.name &&
        dirtyFields.has(dep.name)
      ) {
        validateControl(dep, values)
      }
    })
  }
}

function handleSubmit() {
  const form = formEl.value
  if (!form) {
    return
  }
  const controls = Array.from(form.querySelectorAll<FormControl>(CONTROL_SELECTOR))
  const values = collectValues(form)
  const seenNames = new Set<string>()
  const errors: Record<string, string> = {}
  let firstInvalidControl: HTMLElement | null = null
  let firstErrorMsg = ''

  for (const control of controls) {
    if (seenNames.has(control.name)) {
      continue
    }
    seenNames.add(control.name)
    dirtyFields.add(control.name)

    const res = validateControl(control, values)
    if (!res.valid) {
      errors[control.name] = res.message
      if (!firstInvalidControl) {
        firstInvalidControl = control
        firstErrorMsg = res.message
      }
    }
  }

  const totalErrors = Object.keys(errors).length
  if (totalErrors > 0) {
    errorTip.value = totalErrors > 1 ? `${firstErrorMsg}（共 ${totalErrors} 项需修正）` : firstErrorMsg
    const focusTarget = firstInvalidControl?.classList.contains('lu-switch-native')
      ? firstInvalidControl.closest('.lu-switch-wrap')?.querySelector<HTMLElement>('[role="switch"]') ??
        firstInvalidControl
      : firstInvalidControl
    focusTarget?.focus()
    emit('invalidSubmit', firstErrorMsg, errors)
    return
  }

  errorTip.value = ''
  emit('validSubmit', values)
}

function handleReset() {
  const form = formEl.value
  if (form) {
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'))
    form.querySelectorAll('.lu-form-inline-err').forEach((el) => el.remove())
  }
  dirtyFields.clear()
  errorTip.value = ''
  emit('reset')
}
</script>

<template>
  <form
    ref="formEl"
    class="lu-form"
    novalidate
    @submit.prevent="handleSubmit"
    @reset="handleReset"
    @focusout="handleFieldBlur"
    @input="handleFieldInput"
    @change="handleFieldInput"
  >
    <div v-if="showSummary && errorTip" class="lu-form-error-tip" role="alert">
      <span class="lu-form-error-icon" aria-hidden="true">!</span>
      <span>{{ errorTip }}</span>
    </div>

    <div class="lu-form-fields">
      <slot />
    </div>

    <div v-if="showActions" class="lu-form-actions">
      <slot name="actions">
        <LuButton variant="primary" native-type="submit">{{ submitText }}</LuButton>
        <LuButton v-if="showReset" variant="default" native-type="reset">{{ resetText }}</LuButton>
      </slot>
    </div>
  </form>
</template>

<style scoped>
.lu-form {
  display: flex;
  flex-direction: column;
  gap: var(--lu-form-gap, 18px);
  width: 100%;
}

.lu-form-fields {
  display: flex;
  flex-direction: column;
  gap: var(--lu-form-gap, 16px);
}

.lu-form-error-tip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border: 1px solid color-mix(in srgb, var(--ui-red, #eb4646) 36%, transparent);
  border-radius: var(--ui-radius, 4px);
  background-color: color-mix(in srgb, var(--ui-red, #eb4646) 9%, var(--ui-white, #ffffff));
  color: var(--ui-red, #eb4646);
  font-size: 13.5px;
  line-height: 1.5;
}

.lu-form-error-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: var(--ui-red, #eb4646);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}

.lu-form :deep(.lu-form-inline-err) {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--ui-red, #eb4646);
}

.lu-form :deep([aria-invalid='true']),
.lu-form :deep(.lu-input-box:has([aria-invalid='true'])),
.lu-form :deep(.lu-select-wrap:has([aria-invalid='true'])) {
  border-color: var(--ui-red, #eb4646);
}

.lu-form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding-top: 4px;
}
</style>
