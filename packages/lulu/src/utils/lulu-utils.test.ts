import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPaginationModel, clampPage } from './pagination'
import { validateFieldValue, validateFormRecord } from './validate'
import { clampRangeValue, computeRangePercent } from './range'
import { filterAndSortRows, paginateRows } from './table'
import {
  buildThemeCssSnippet,
  buildThemeInitScript,
  cycleThemeMode,
  getThemePreset,
  LU_THEME_PRESETS,
  resolveEffectiveTheme,
} from './theme'
import { hideLightTip, showLightTip } from './light-tip'
import { useLightTip } from '../composables/useLightTip'
import { buildConfigTokenVars } from './config'
import { getLuIconElements, LU_ICON_NAMES } from './icons'
import { getAvatarFontSize, getAvatarInitials, getAvatarMaxChars } from './display'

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

test('icon registry provides valid SVG primitives for every registered icon including blog/content icons', () => {
  assert.ok(LU_ICON_NAMES.length >= 55)
  for (const required of [
    'monitor',
    'star',
    'bookmark',
    'rss',
    'external-link',
    'calendar',
    'clock',
    'arrow-left',
    'arrow-right',
    'tag',
    'filter',
  ] as const) {
    assert.ok(LU_ICON_NAMES.includes(required), `missing built-in icon: ${required}`)
  }
  for (const name of LU_ICON_NAMES) {
    const els = getLuIconElements(name)
    assert.ok(els.length > 0, `icon ${name} must have at least one SVG primitive`)
  }
})

function createMockDomEnv(prefersDark: boolean, initialStorage: Record<string, string> = {}) {
  const storage = new Map<string, string>(Object.entries(initialStorage))
  const styleProps = new Map<string, string>()
  const classes = new Set<string>()
  const dataset: Record<string, string> = {}
  const mqlListeners: Array<(e: { matches: boolean }) => void> = []
  let currentDark = prefersDark

  const localStorage = {
    getItem: (k: string) => (storage.has(k) ? storage.get(k)! : null),
    setItem: (k: string, v: string) => storage.set(k, String(v)),
    removeItem: (k: string) => storage.delete(k),
  }
  const documentElement = {
    dataset,
    classList: {
      toggle: (cls: string, force?: boolean) => (force ? classes.add(cls) : classes.delete(cls), classes.has(cls)),
      contains: (cls: string) => classes.has(cls),
    },
    style: {
      setProperty: (k: string, v: string) => styleProps.set(k, v),
      removeProperty: (k: string) => styleProps.delete(k),
      getPropertyValue: (k: string) => styleProps.get(k) ?? '',
    },
  }
  const win = {
    localStorage,
    matchMedia: () => ({
      get matches() { return currentDark },
      addEventListener: (_t: string, fn: (e: { matches: boolean }) => void) => mqlListeners.push(fn),
    }),
    addEventListener: () => {},
    dispatchEvent: () => true,
    setTimeout: globalThis.setTimeout.bind(globalThis),
    clearTimeout: globalThis.clearTimeout.bind(globalThis),
  }
  return {
    win, doc: { documentElement }, localStorage, storage, styleProps, classes, dataset,
    setSystemDark(next: boolean) {
      currentDark = next
      for (const fn of mqlListeners) fn({ matches: next })
    },
  }
}

test('buildThemeInitScript derives polarity-aware preset colors and ignores stale color hexes in vars', () => {
  const run = new Function('window', 'document', 'localStorage', buildThemeInitScript())
  const darkEnv = createMockDomEnv(true, {
    'lulu-theme-mode': 'auto',
    'lulu-theme-preset': 'emerald',
    'lulu-theme-vars': JSON.stringify({ '--ui-blue': '#109966', '--ui-dark-blue': '#0a754d', '--ui-radius': '8px' }),
  })
  run(darkEnv.win, darkEnv.doc, darkEnv.localStorage)
  assert.equal(darkEnv.classes.has('dark'), true)
  assert.equal(darkEnv.dataset.luTheme, 'dark')
  assert.equal(darkEnv.styleProps.get('--ui-blue'), '#34d399')
  assert.equal(darkEnv.styleProps.get('--ui-dark-blue'), '#10b981')
  assert.equal(darkEnv.styleProps.get('--ui-radius'), '8px')

  const lightEnv = createMockDomEnv(false, {
    'lulu-theme-mode': 'auto',
    'lulu-theme-preset': 'emerald',
    'lulu-theme-vars': JSON.stringify({ '--ui-radius': '10px' }),
  })
  run(lightEnv.win, lightEnv.doc, lightEnv.localStorage)
  assert.equal(lightEnv.classes.has('dark'), false)
  assert.equal(lightEnv.dataset.luTheme, 'light')
  assert.equal(lightEnv.styleProps.get('--ui-blue'), '#109966')
  assert.equal(lightEnv.styleProps.get('--ui-dark-blue'), '#0a754d')
  assert.equal(lightEnv.styleProps.get('--ui-radius'), '10px')
})

test('useTheme hydrates DOM immediately on init and switches auto preset polarity cleanly', async () => {
  const g = globalThis as Record<string, unknown>
  const [prevWin, prevDoc] = [g.window, g.document]
  const env = createMockDomEnv(true, {
    'lulu-theme-mode': 'auto',
    'lulu-theme-preset': 'indigo',
    'lulu-theme-vars': JSON.stringify({ '--ui-blue': '#4f46e5', '--ui-radius': '10px' }),
  })
  g.window = env.win
  g.document = env.doc
  try {
    const { useTheme } = await import('../composables/useTheme')
    const store = useTheme()
    assert.equal(env.classes.has('dark'), true)
    assert.equal(env.dataset.luTheme, 'dark')
    assert.equal(env.styleProps.get('--ui-blue'), '#818cf8')
    assert.equal(env.styleProps.get('--ui-dark-blue'), '#6366f1')
    assert.equal(env.styleProps.get('--ui-radius'), '10px')

    env.setSystemDark(false)
    assert.equal(env.classes.has('dark'), false)
    assert.equal(env.dataset.luTheme, 'light')
    assert.equal(env.styleProps.get('--ui-blue'), '#4f46e5')
    assert.equal(env.styleProps.get('--ui-dark-blue'), '#3730a3')

    store.setRadius(12)
    await Promise.resolve()
    const savedVars = JSON.parse(env.storage.get('lulu-theme-vars') ?? '{}') as Record<string, string>
    assert.equal(savedVars['--ui-radius'], '12px')
    assert.equal(savedVars['--ui-blue'], undefined)
    assert.equal(savedVars['--ui-dark-blue'], undefined)
  } finally {
    g.window = prevWin
    g.document = prevDoc
  }
})

test('showLightTip / hideLightTip & useLightTip use popover="manual" with ARIA roles and fallback', () => {
  const g = globalThis as Record<string, unknown>
  const prevDoc = g.document
  let showCalls = 0
  let hideCalls = 0
  const attrs = new Map<string, string>()
  const listeners = new Map<string, () => void>()
  let createdPortal: Record<string, unknown> | null = null

  const mockPortal: Record<string, unknown> = {
    id: '',
    style: {} as Record<string, string>,
    textContent: '',
    setAttribute: (k: string, v: string) => attrs.set(k, v),
    addEventListener: (ev: string, fn: () => void) => listeners.set(ev, fn),
    showPopover: () => { showCalls += 1 },
    hidePopover: () => { hideCalls += 1 },
  }
  g.document = {
    getElementById: (id: string) => (createdPortal && createdPortal.id === id ? createdPortal : null),
    createElement: () => (createdPortal = mockPortal),
    body: { appendChild: () => {} },
  }

  try {
    let dismissed = 0
    showLightTip('操作失败', 'danger', 0, () => { dismissed += 1 })
    assert.equal(attrs.get('popover'), 'manual')
    assert.equal(attrs.get('role'), 'alert')
    assert.equal(attrs.get('aria-live'), 'assertive')
    assert.equal((mockPortal.style as Record<string, string>).margin, '0')
    assert.equal((mockPortal.style as Record<string, string>).display, 'inline-flex')
    assert.equal(showCalls, 1)

    listeners.get('click')?.()
    assert.equal(dismissed, 1)
    assert.equal((mockPortal.style as Record<string, string>).display, 'none')
    assert.ok(hideCalls >= 1)

    // Graceful fallback when showPopover/hidePopover are absent
    delete mockPortal.showPopover
    delete mockPortal.hidePopover
    const tip = useLightTip()
    tip.success('保存成功', 0)
    assert.equal(tip.visible.value, true)
    assert.equal(tip.lastMessage.value, '保存成功')
    assert.equal(attrs.get('role'), 'status')
    assert.equal(attrs.get('aria-live'), 'polite')
    assert.equal((mockPortal.style as Record<string, string>).zIndex, 'calc(var(--ui-z-index, 100) + 1100)')
    hideLightTip()
    assert.equal(tip.visible.value, false)
  } finally {
    g.document = prevDoc
  }
})

test('avatar helpers collapse xs (24px) initials to one glyph while keeping two for sm and above', () => {
  assert.equal(getAvatarInitials('清岚', getAvatarMaxChars(24)), '岚')
  assert.equal(getAvatarInitials('Alice Chen', getAvatarMaxChars(24)), 'A')
  assert.equal(getAvatarInitials('清岚', getAvatarMaxChars(30)), '清岚')
  assert.equal(getAvatarInitials('Alice Chen', getAvatarMaxChars(30)), 'AC')
  assert.equal(getAvatarFontSize(24), 12)
  assert.equal(getAvatarFontSize(58), 21)
})
