import test from 'node:test'
import assert from 'node:assert/strict'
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
