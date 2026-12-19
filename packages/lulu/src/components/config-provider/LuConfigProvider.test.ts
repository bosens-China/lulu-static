import test from 'node:test'
import assert from 'node:assert/strict'
import { buildConfigTokenVars, serializeConfigStyle } from '../../utils/config'

test('LuConfigProvider resolves density presets, brand/semantic colors, space, motion, and custom tokens', () => {
  const vars = buildConfigTokenVars({
    size: 'sm',
    primaryColor: '#109966',
    successColor: '#16a34a',
    warningColor: '#d97706',
    dangerColor: '#dc2626',
    radius: 8,
    space: 16,
    motion: 'fast',
    scrollbarSize: 10,
    zIndex: 300,
    tokens: {
      border: '#27272a',
      '--custom-gap': '12px',
    },
  })

  assert.equal(vars['--ui-component-height'], '32px')
  assert.equal(vars['--ui-font'], '13px')
  assert.equal(vars['--ui-space'], '16px')
  assert.equal(vars['--ui-space-md'], '16px')
  assert.equal(vars['--ui-animate-time'], '0.1s')
  assert.equal(vars['--ui-blue'], '#109966')
  assert.equal(vars['--ui-green'], '#16a34a')
  assert.equal(vars['--ui-orange'], '#d97706')
  assert.equal(vars['--ui-red'], '#dc2626')
  assert.equal(vars['--ui-dark-blue'], 'color-mix(in srgb, #109966 84%, #000000)')
  assert.equal(vars['--ui-focus-ring'], 'color-mix(in srgb, #109966 28%, transparent)')
  assert.equal(vars['--ui-list-selected'], 'color-mix(in srgb, #109966 14%, var(--ui-white, #ffffff))')
  assert.equal(vars['--ui-radius'], '8px')
  assert.equal(vars['--ui-scrollbar-size'], '10px')
  assert.equal(vars['--ui-z-index'], '300')
  assert.equal(vars['--ui-border'], '#27272a')
  assert.equal(vars['--custom-gap'], '12px')
})

test('LuConfigProvider derives lightened --ui-dark-blue in dark theme and syncs --ui-space-md with density/space', () => {
  const darkVars = buildConfigTokenVars({
    theme: 'dark',
    size: 'sm',
    primaryColor: '#3b82f6',
  })
  assert.equal(darkVars['--ui-dark-blue'], 'color-mix(in srgb, #3b82f6 82%, #ffffff)')
  assert.equal(darkVars['--ui-space'], '8px')
  assert.equal(darkVars['--ui-space-md'], '8px')

  const overriddenSpaceMd = buildConfigTokenVars({
    space: 20,
    tokens: { 'space-md': '14px' },
  })
  assert.equal(overriddenSpaceMd['--ui-space'], '20px')
  assert.equal(overriddenSpaceMd['--ui-space-md'], '14px')
})

test('LuConfigProvider explicit tokens override derived focus-ring and list-selected variables', () => {
  const vars = buildConfigTokenVars({
    primaryColor: '#4f46e5',
    tokens: {
      'focus-ring': 'rgba(79, 70, 229, 0.35)',
      '--ui-list-selected': '#eef2ff',
    },
  })

  assert.equal(vars['--ui-blue'], '#4f46e5')
  assert.equal(vars['--ui-focus-ring'], 'rgba(79, 70, 229, 0.35)')
  assert.equal(vars['--ui-list-selected'], '#eef2ff')
})

test('LuConfigProvider explicit componentHeight/fontSize override size preset and empty config yields undefined', () => {
  assert.equal(serializeConfigStyle({}), undefined)

  const style = serializeConfigStyle({
    size: 'sm',
    componentHeight: 44,
    fontSize: '15px',
    primaryColor: '#3b82f6',
    primaryHoverColor: '#2563eb',
  })
  assert.ok(style)
  assert.match(style, /--ui-component-height: 44px/)
  assert.match(style, /--ui-font: 15px/)
  assert.match(style, /--ui-dark-blue: #2563eb/)
})
