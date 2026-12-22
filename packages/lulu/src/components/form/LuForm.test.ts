import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildConfigTokenVars, serializeConfigStyle } from '../../utils/config'
import { validateFieldValue, validateFormRecord } from '../../utils/validate'

test('LuForm validator enforces required, slug, email, password, and cross-field match', () => {
  assert.equal(validateFieldValue('', { name: 'slug', required: true, label: '标识' }).valid, false)
  assert.equal(validateFieldValue('lulu-docs', { name: 'slug', label: '标识', type: 'slug', required: true }).valid, true)
  assert.equal(validateFieldValue('INVALID SLUG!', { name: 'slug', label: '标识', type: 'slug', required: true }).valid, false)
  assert.equal(validateFieldValue('dev@lulu.ui', { name: 'email', label: '邮箱', type: 'email', required: true }).valid, true)
  assert.equal(validateFieldValue('abc123', { name: 'password', label: '密码', type: 'password', minLength: 6 }).valid, true)

  const mismatch = validateFormRecord(
    { password: 'pass123', confirmPassword: 'other' },
    [
      { name: 'password', label: '密码', type: 'password', minLength: 6, required: true },
      { name: 'confirmPassword', label: '确认密码', matchField: 'password', matchMessage: '两次密码不一致' },
    ],
  )
  assert.equal(mismatch.valid, false)
  assert.equal(mismatch.errors.confirmPassword, '两次密码不一致')
})

test('LuForm validator catches empty matchField/validator, strips g/y regex flags, handles bad regex, and preserves password whitespace', () => {
  // Empty confirmPassword must NOT silently bypass matchField when password is set
  const emptyConfirm = validateFormRecord(
    { password: 'pass123', confirmPassword: '' },
    [
      { name: 'password', label: '密码', type: 'password', minLength: 6 },
      { name: 'confirmPassword', label: '确认密码', matchField: 'password', matchMessage: '请再次输入密码' },
    ],
  )
  assert.equal(emptyConfirm.valid, false)
  assert.equal(emptyConfirm.errors.confirmPassword, '请再次输入密码')

  // Both empty and not required -> valid
  const bothEmpty = validateFormRecord(
    { password: '', confirmPassword: '' },
    [
      { name: 'password', label: '密码', type: 'password' },
      { name: 'confirmPassword', label: '确认密码', matchField: 'password' },
    ],
  )
  assert.equal(bothEmpty.valid, true)

  // Custom validator runs even when field is empty
  const customEmpty = validateFieldValue(
    '',
    {
      name: 'note',
      label: '备注',
      validator: (val, all) => (all.requireNote && !val ? '勾选后必须填写备注' : ''),
    },
    { requireNote: true },
  )
  assert.equal(customEmpty.valid, false)
  assert.equal(customEmpty.message, '勾选后必须填写备注')

  // Global / sticky RegExp does not alternate due to lastIndex mutation
  const globalRule = { name: 'code', label: '编码', pattern: /^[a-z]+$/g }
  assert.equal(validateFieldValue('abc', globalRule).valid, true)
  assert.equal(validateFieldValue('abc', globalRule).valid, true)
  assert.equal(validateFieldValue('abc', globalRule).valid, true)

  // Malformed regex string does not throw uncaught SyntaxError
  assert.doesNotThrow(() => {
    const res = validateFieldValue('abc', { name: 'bad', label: '测试', pattern: '[unclosed(' })
    assert.equal(res.valid, true)
  })

  // Passwords and preserveWhitespace rules are NOT destructively trimmed
  assert.equal(
    validateFieldValue('  ab12', { name: 'pwd', label: '密码', type: 'password', minLength: 6 }).valid,
    true,
  )
  assert.equal(
    validateFieldValue(' abc123 ', {
      name: 'confirm',
      label: '确认密码',
      type: 'password',
      matchField: 'password',
    }, { password: 'abc123' }).valid,
    false,
  )
  assert.equal(
    validateFieldValue('abc123 ', {
      name: 'confirm',
      label: '确认密码',
      preserveWhitespace: true,
      matchField: 'password',
    }, { password: 'abc123' }).valid,
    false,
  )
  assert.equal(
    validateFieldValue('  abc  ', {
      name: 'bio',
      label: '简介',
      preserveWhitespace: true,
      minLength: 7,
    }).valid,
    true,
  )
})

test('LuForm size cascade reuses buildConfigTokenVars and cascades CSS hooks without double-shrinking buttons', () => {
  assert.deepEqual(buildConfigTokenVars({ size: 'sm' }), {
    '--ui-component-height': '32px',
    '--ui-font': '13px',
    '--ui-space': '8px',
    '--ui-space-md': '8px',
  })
  assert.equal(
    serializeConfigStyle({ size: 'lg', tokens: { '--lu-form-item-label-width': '140px' } }),
    '--ui-component-height: 46px; --ui-font: 15px; --ui-space: 16px; --ui-space-md: 16px; --lu-form-item-label-width: 140px',
  )
  assert.equal(serializeConfigStyle({}), undefined)

  const formSource = readFileSync(fileURLToPath(new URL('./LuForm.vue', import.meta.url)), 'utf8')
  const lineCount = formSource.split(/\r?\n/).length
  assert.ok(lineCount <= 400, `LuForm.vue must stay <= 400 lines, got ${lineCount}`)

  for (const needle of [
    'size?: LuSize',
    "layout?: 'vertical' | 'horizontal'",
    'labelWidth?: string',
    'disabled?: boolean',
    'serializeConfigStyle',
    '.lu-form--sm',
    '.lu-form--md',
    '.lu-form--lg',
    '.lu-form--horizontal',
    '--lu-checkbox-size: 15px',
    '--lu-radio-size: 15px',
    '--lu-switch-width: 36px',
    '--lu-switch-height: 20px',
    '<fieldset class="lu-form-fields" :disabled="disabled || undefined">',
  ]) {
    assert.ok(formSource.includes(needle), `LuForm.vue missing expected token/hook: ${needle}`)
  }

  // Default submit/reset buttons must inherit cascaded --ui-component-height instead of double-shrinking via :size="size"
  assert.equal(formSource.includes(':size="size"'), false)
})

test('LuForm wires :rules / :schema with stale-run guards and LuFormItem hooks stay 0 B JS', () => {
  const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8')
  const form = read('./LuForm.vue')
  const item = read('../form-item/LuFormItem.vue')
  const dom = read('../../utils/form-dom.ts')

  for (const needle of [
    'rules?: LuFormRules',
    'schema?: LuStandardSchema',
    'validateFieldWithRules',
    'validateWithStandardSchema',
    'findMatchDependents',
    'latestRun',
    'submitToken',
    "'submit', schemaResult?.errors",
  ]) {
    assert.ok(form.includes(needle), `LuForm.vue missing: ${needle}`)
  }
  assert.ok(form.split(/\r?\n/).length <= 400, 'LuForm.vue must stay <= 400 lines')

  for (const needle of [
    'name?: string',
    ':data-lu-field="name || undefined"',
    ":data-lu-label=\"label || undefined\"",
    "[data-lu-invalid='true']",
  ]) {
    assert.ok(item.includes(needle), `LuFormItem.vue missing: ${needle}`)
  }
  assert.equal(/ref\(|computed\(|watch\(|onMounted/.test(item), false, 'LuFormItem must stay script-free (0 B JS)')

  assert.ok(dom.includes('data-lu-invalid'), 'form-dom must toggle data-lu-invalid on the field item')
  assert.ok(dom.includes('luErrFor'), 'form-dom must key inline errors per field so only one message renders')
})
