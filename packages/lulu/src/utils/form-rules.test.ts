import test from 'node:test'
import assert from 'node:assert/strict'
import {
  findMatchDependents,
  hasRuleTrigger,
  LU_RULE_MESSAGES,
  normalizeRules,
  pickRulesForTrigger,
  validateFieldWithRules,
  type LuFormRule,
} from './form-rules'
import { validateWithStandardSchema, type LuStandardSchema } from './standard-schema'

const check = (label: string, value: Parameters<typeof validateFieldWithRules>[0]['value'], rules: LuFormRule[], allValues = {}) =>
  validateFieldWithRules({ name: 'field', label, value, rules, allValues })

test('validateFieldWithRules applies Chinese default messages for required, type, min/max, enum and pattern', async () => {
  assert.equal((await check('邮箱', '', [{ required: true }])).message, '请填写邮箱')
  assert.equal((await check('邮箱', 'bad', [{ type: 'email' }])).message, '邮箱不是有效的电子邮箱地址')
  assert.equal((await check('邮箱', '', [{ type: 'email' }])).valid, true)
  assert.equal((await check('邮箱', 'dev@lulu.ui', [{ type: 'email', required: true }])).valid, true)
  assert.equal((await check('密码', 'ab', [{ required: true }, { min: 6 }])).message, '密码至少需要 6 个字符')
  assert.equal((await check('昵称', 'abcdefgh', [{ max: 5 }])).message, '昵称不能超过 5 个字符')
  assert.equal((await check('年龄', '105', [{ type: 'number', max: 100 }])).message, '年龄不能大于 100')
  assert.equal((await check('年龄', '18', [{ type: 'integer', min: 0, max: 100 }])).valid, true)
  assert.equal((await check('年龄', '1.5', [{ type: 'integer' }])).message, '年龄必须是整数')
  assert.equal((await check('状态', 'z', [{ type: 'enum', enum: ['a', 'b'] }])).message, '状态必须是 a, b 其中之一')
  assert.equal((await check('标识', 'Bad Slug', [{ pattern: /^[a-z-]+$/ }])).message, '标识格式不正确')
  assert.equal((await check('标识', 'bad', [{ pattern: '^[a-z-]+$', message: '仅限小写' }])).valid, true)
  assert.equal((await check('备注', '   ', [{ required: true, whitespace: true }])).valid, false)
})

test('validateFieldWithRules honors custom message, first-failure order, boolean and checkbox-group values', async () => {
  const res = await check('用户名', '', [{ required: true, message: '请输入用户名' }, { min: 3, message: '太短' }])
  assert.equal(res.message, '请输入用户名')
  assert.equal((await check('协议', false, [{ required: true }])).message, '请先勾选协议')
  assert.equal((await check('协议', true, [{ required: true }])).valid, true)
  assert.equal((await check('特性', [], [{ required: true }])).message, '请至少选择一项特性')
  assert.equal((await check('特性', ['a'], [{ minChecked: 2 }])).message, '特性至少需要勾选 2 项')
  assert.equal((await check('特性', ['a', 'b', 'c'], [{ maxChecked: 2, message: '最多 2 项' }])).message, '最多 2 项')
  assert.equal((await check('特性', ['a', 'b'], [{ required: true, minChecked: 2 }])).valid, true)
})

test('validateFieldWithRules supports matchField sugar plus sync and async validators', async () => {
  const mismatch = await check('确认密码', 'x', [{ matchField: 'password', matchMessage: '两次密码不一致' }], { password: 'y' })
  assert.equal(mismatch.message, '两次密码不一致')
  const emptyConfirm = await check('确认密码', '', [{ matchField: 'password' }], { password: 'y' })
  assert.equal(emptyConfirm.valid, false)
  assert.equal((await check('确认密码', 'y', [{ matchField: 'password' }], { password: 'y' })).valid, true)

  const taken = await check('用户名', 'admin', [
    { validator: async (value) => new Promise((resolve) => setTimeout(() => resolve(value === 'admin' ? '用户名已被占用' : ''), 5)) },
  ])
  assert.deepEqual(taken, { valid: false, message: '用户名已被占用' })
  assert.equal((await check('用户名', 'bob', [{ validator: async () => '' }])).valid, true)
  assert.equal((await check('X', 'v', [{ validator: () => false, message: '自定义失败' }])).message, '自定义失败')
  assert.equal((await check('X', 'v', [{ validator: () => { throw new Error('抛错') } }])).message, '抛错')
  assert.equal((await check('X', 'v', [{ validator: (_v, all) => (all.other ? '' : '依赖字段缺失') }], { other: 'ok' })).valid, true)
})

test('rule helpers normalize, filter by trigger and find matchField dependents', () => {
  const rules = {
    password: { required: true },
    confirm: [{ matchField: 'password' }, { trigger: 'blur' as const, required: true }],
  }
  assert.equal(normalizeRules(rules, 'missing'), undefined)
  assert.equal(normalizeRules(rules, 'password')?.length, 1)
  const confirmRules = normalizeRules(rules, 'confirm') ?? []
  assert.equal(pickRulesForTrigger(confirmRules, 'input').length, 1)
  assert.equal(pickRulesForTrigger(confirmRules, 'blur').length, 2)
  assert.equal(pickRulesForTrigger(confirmRules, 'submit').length, 2)
  assert.equal(hasRuleTrigger(confirmRules, 'blur'), true)
  assert.equal(hasRuleTrigger(confirmRules, 'input'), false)
  assert.deepEqual(findMatchDependents(rules, 'password'), ['confirm'])
  assert.equal(typeof LU_RULE_MESSAGES.required, 'string')
})

test('validateWithStandardSchema maps issues to field names, root messages and thrown errors', async () => {
  const schema: LuStandardSchema = {
    '~standard': {
      version: 1,
      vendor: 'mock',
      validate: async (input) => {
        const values = input as Record<string, string>
        const issues = []
        if (!values.email?.includes('@')) issues.push({ message: '邮箱格式错误', path: ['email'] })
        if (values.email === 'x') issues.push({ message: '重复', path: [{ key: 'email' }] })
        if (values.name === 'root') issues.push({ message: '整体校验失败' })
        return issues.length ? { issues } : { value: values }
      },
    },
  }
  const bad = await validateWithStandardSchema(schema, { email: 'x', name: 'root' })
  assert.equal(bad.valid, false)
  assert.deepEqual(bad.errors, { email: '邮箱格式错误' })
  assert.equal(bad.rootMessage, '整体校验失败')
  assert.equal((await validateWithStandardSchema(schema, { email: 'a@b.c', name: 'ok' })).valid, true)

  const throwing: LuStandardSchema = {
    '~standard': { version: 1, vendor: 'mock', validate: () => { throw new Error('schema 崩溃') } },
  }
  const crashed = await validateWithStandardSchema(throwing, {})
  assert.equal(crashed.valid, false)
  assert.equal(crashed.rootMessage, 'schema 崩溃')
})

test('validateFieldWithRules preserves type: any and custom validator/minChecked on non-string values', async () => {
  const customPass = await check('标签', ['a'], [
    { type: 'any', message: '自定义错误', validator: () => true },
  ])
  assert.equal(customPass.valid, true)

  const customFail = await check('标签', ['a'], [
    { type: 'any', message: '自定义错误', validator: () => false },
  ])
  assert.equal(customFail.valid, false)
  assert.equal(customFail.message, '自定义错误')

  const checkedPass = await check('特性', ['a', 'b'], [
    { type: 'any', minChecked: 2, message: '至少选 2 项' },
  ])
  assert.equal(checkedPass.valid, true)

  const requiredEmpty = await check('标签', '', [{ type: 'any', required: true }])
  assert.equal(requiredEmpty.valid, false)
  assert.equal(requiredEmpty.message, '请填写标签')

  const requiredFilled = await check('标签', 'ok', [{ type: 'any', required: true }])
  assert.equal(requiredFilled.valid, true)
})
