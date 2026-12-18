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
