import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPaginationModel, clampPage } from './pagination'
import { validateFieldValue, validateFormRecord } from './validate'
import { clampRangeValue, computeRangePercent } from './range'
import { filterAndSortRows, paginateRows } from './table'
import { buildThemeCssSnippet, cycleThemeMode, getThemePreset, LU_THEME_PRESETS, resolveEffectiveTheme } from './theme'
import { buildConfigTokenVars } from './config'
import { getLuIconElements, LU_ICON_NAMES } from './icons'

test('pagination computes clamped pages and ellipsis slots cleanly', () => {
  assert.equal(clampPage(0, 10), 1)
  assert.equal(clampPage(15, 10), 10)
  assert.equal(clampPage(4, 10), 4)
  assert.equal(clampPage(Number.NaN, 10), 1)
  assert.equal(clampPage(Number.POSITIVE_INFINITY, 10), 1)

  const compact = buildPaginationModel(1, 5).items
  assert.deepEqual(
    compact.map((i) => (i.type === 'page' ? i.page : '…')),
    [1, 2, 3, 4, 5],
  )

  const mid = buildPaginationModel(7, 14).items
  assert.deepEqual(
    mid.map((i) => (i.type === 'page' ? i.page : '…')),
    [1, '…', 6, 7, 8, '…', 14],
  )

  const manyStart = buildPaginationModel(1, 50).items
  assert.deepEqual(
    manyStart.map((i) => (i.type === 'page' ? i.page : '…')),
    [1, 2, 3, 4, 5, '…', 50],
  )

  const manyEnd = buildPaginationModel(50, 50).items
  assert.deepEqual(
    manyEnd.map((i) => (i.type === 'page' ? i.page : '…')),
    [1, '…', 46, 47, 48, 49, 50],
  )
})

test('validateFieldValue enforces required, email, slug, number, password, phone, and checkbox rules', () => {
  assert.equal(validateFieldValue('', { name: 'title', label: '标题', required: true }).valid, false)
  assert.equal(validateFieldValue('bad-email', { name: 'email', label: '邮箱', type: 'email' }).valid, false)
  assert.equal(validateFieldValue('dev@lulu.ui', { name: 'email', label: '邮箱', type: 'email' }).valid, true)
  assert.equal(validateFieldValue('LuLu_Bad', { name: 'slug', label: '标识', type: 'slug' }).valid, false)
  assert.equal(validateFieldValue('lu-button', { name: 'slug', label: '标识', type: 'slug' }).valid, true)
  assert.equal(validateFieldValue(false, { name: 'agree', label: '协议', required: true }).valid, false)
  assert.equal(validateFieldValue('105', { name: 'pct', label: '比例', type: 'number', min: 0, max: 100 }).valid, false)
  assert.equal(validateFieldValue('abcdef', { name: 'pwd', label: '密码', type: 'password' }).valid, false)
  assert.equal(validateFieldValue('abc12345', { name: 'pwd', label: '密码', type: 'password' }).valid, true)
  assert.equal(validateFieldValue('13800138000', { name: 'phone', label: '手机号', type: 'phone' }).valid, true)
  assert.equal(validateFieldValue('12345', { name: 'phone', label: '手机号', type: 'phone' }).valid, false)
})

test('validateFormRecord checks cross-field matching, checkbox groups, and custom validators', () => {
  const res = validateFormRecord(
    {
      name: 'LuLu',
      password: 'pass1234',
      confirmPassword: 'pass9999',
      roles: ['viewer'],
    },
    [
      { name: 'name', label: '项目名', required: true, minLength: 3 },
      { name: 'password', label: '密码', required: true, type: 'password', minLength: 6 },
      {
        name: 'confirmPassword',
        label: '确认密码',
        required: true,
        matchField: 'password',
        matchMessage: '两次输入的密码不一致',
      },
      { name: 'roles', label: '权限角色', required: true, minChecked: 2 },
    ],
  )
  assert.equal(res.valid, false)
  assert.equal(res.firstErrorField, 'confirmPassword')
  assert.equal(res.errors.confirmPassword, '两次输入的密码不一致')
  assert.match(res.errors.roles, /至少需要勾选 2 项/)
  assert.equal(res.errorList.length, 2)

  const ok = validateFormRecord(
    {
      name: 'LuLu',
      password: 'pass1234',
      confirmPassword: 'pass1234',
      roles: ['viewer', 'editor'],
    },
    [
      { name: 'name', label: '项目名', required: true, minLength: 3 },
      { name: 'password', label: '密码', required: true, type: 'password', minLength: 6 },
      { name: 'confirmPassword', label: '确认密码', required: true, matchField: 'password' },
      { name: 'roles', label: '权限角色', required: true, minChecked: 2 },
    ],
  )
  assert.equal(ok.valid, true)
  assert.equal(ok.errorList.length, 0)
})

test('range helpers snap to step and compute normalized percentages', () => {
  assert.equal(clampRangeValue(120, 0, 100, 5), 100)
  assert.equal(clampRangeValue(13, 0, 100, 5), 15)
  assert.equal(clampRangeValue(Number.NaN, 10, 50, 5), 10)
  assert.equal(clampRangeValue(30, 100, 0, 10), 30)
  assert.equal(computeRangePercent(50, 0, 100), 50)
  assert.equal(computeRangePercent(30, 20, 60), 25)
  assert.equal(computeRangePercent(10, 10, 10), 0)
})

test('table filter, sort, and paginateRows return deterministic results', () => {
  const rows = [
    { name: 'LuTable', js: 3200 },
    { name: 'LuButton', js: 0 },
    { name: 'LuDialog', js: 980 },
    { name: 'LuDrawer', js: 1120 },
    { name: 'LuForm', js: 2400 },
  ]
  const sorted = filterAndSortRows(rows, { sortKey: 'js', sortOrder: 'asc' })
  assert.deepEqual(
    sorted.map((r) => r.name),
    ['LuButton', 'LuDialog', 'LuDrawer', 'LuForm', 'LuTable'],
  )
  const filtered = filterAndSortRows(rows, { query: 'dialog', searchKeys: ['name'] })
  assert.equal(filtered.length, 1)
  assert.equal(filtered[0].name, 'LuDialog')

  const page2 = paginateRows(sorted, 2, 2)
  assert.equal(page2.page, 2)
  assert.equal(page2.totalPages, 3)
  assert.equal(page2.start, 3)
  assert.equal(page2.end, 4)
  assert.deepEqual(
    page2.items.map((r) => r.name),
    ['LuDrawer', 'LuForm'],
  )

  const emptyPage = paginateRows([], 3, 5)
  assert.equal(emptyPage.page, 1)
  assert.equal(emptyPage.totalPages, 1)
  assert.equal(emptyPage.start, 0)
  assert.equal(emptyPage.end, 0)
})

test('theme helper resolves auto mode, cycles auto/light/dark, and builds CSS override snippet', () => {
  assert.equal(resolveEffectiveTheme('auto', true), 'dark')
  assert.equal(resolveEffectiveTheme('auto', false), 'light')
  assert.equal(resolveEffectiveTheme('light', true), 'light')
  assert.equal(resolveEffectiveTheme('dark', false), 'dark')
  assert.equal(cycleThemeMode('auto'), 'light')
  assert.equal(cycleThemeMode('light'), 'dark')
  assert.equal(cycleThemeMode('dark'), 'auto')

  const defaultPreset = getThemePreset('lulu-blue')
  assert.equal(defaultPreset.darkBlue, '#3b82f6')
  assert.equal(defaultPreset.darkDarkBlue, '#60a5fa')
  assert.equal(LU_THEME_PRESETS.length, 5)

  const preset = getThemePreset('emerald')
  assert.equal(preset.id, 'emerald')
  const css = buildThemeCssSnippet({
    mode: 'auto',
    presetId: 'emerald',
    radius: 8,
    componentHeight: 36,
    fontSize: 14,
  })
  assert.match(css, /--ui-blue: #109966;/)
  assert.match(css, /--ui-radius: 8px;/)
  assert.match(css, /html\.dark \{/)
})

test('config helper derives --ui-focus-ring and --ui-list-selected from primaryColor unless overridden', () => {
  const derived = buildConfigTokenVars({ primaryColor: '#d97706' })
  assert.equal(derived['--ui-focus-ring'], 'color-mix(in srgb, #d97706 28%, transparent)')
  assert.equal(derived['--ui-list-selected'], 'color-mix(in srgb, #d97706 14%, var(--ui-white, #ffffff))')

  const overridden = buildConfigTokenVars({
    primaryColor: '#d97706',
    tokens: {
      '--ui-focus-ring': '0 0 0 3px rgba(217, 119, 6, 0.3)',
      'list-selected': '#fef3c7',
    },
  })
  assert.equal(overridden['--ui-focus-ring'], '0 0 0 3px rgba(217, 119, 6, 0.3)')
  assert.equal(overridden['--ui-list-selected'], '#fef3c7')
})

test('icon registry provides valid SVG primitives for every registered icon including monitor', () => {
  assert.ok(LU_ICON_NAMES.length >= 30)
  assert.ok(LU_ICON_NAMES.includes('monitor'))
  for (const name of LU_ICON_NAMES) {
    const els = getLuIconElements(name)
    assert.ok(els.length > 0, `icon ${name} must have at least one SVG primitive`)
  }
})
