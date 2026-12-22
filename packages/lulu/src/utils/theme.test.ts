import test from 'node:test'
import assert from 'node:assert/strict'
import { cycleThemeMode, resolveEffectiveTheme } from './theme'

interface MockMatchMedia {
  matches: boolean
  addEventListener: (type: string, listener: (event: { matches: boolean }) => void) => void
  emit: (matches: boolean) => void
}

function installMockWindow(initialPrefersDark: boolean): MockMatchMedia {
  const listeners: Array<(event: { matches: boolean }) => void> = []
  const mql: MockMatchMedia = {
    matches: initialPrefersDark,
    addEventListener(type, listener) {
      if (type === 'change') listeners.push(listener)
    },
    emit(matches) {
      mql.matches = matches
      for (const listener of listeners) listener({ matches })
    },
  }
  const storage = new Map<string, string>()
  const noop = () => {}
  const classSet = new Set<string>()
  const styleMap = new Map<string, string>()
  const root = {
    dataset: {} as Record<string, string>,
    classList: {
      toggle(name: string, force?: boolean) {
        const on = force ?? !classSet.has(name)
        if (on) classSet.add(name)
        else classSet.delete(name)
        return on
      },
    },
    style: {
      setProperty: (k: string, v: string) => styleMap.set(k, v),
      removeProperty: (k: string) => styleMap.delete(k),
    },
  }
  Object.assign(globalThis, {
    document: { documentElement: root },
    window: {
      matchMedia: () => mql,
      localStorage: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => { storage.set(k, v) },
        removeItem: (k: string) => { storage.delete(k) },
      },
      addEventListener: noop,
      dispatchEvent: noop,
    },
    CustomEvent: class CustomEvent {
      detail: unknown
      constructor(_name: string, init?: { detail?: unknown }) {
        this.detail = init?.detail
      }
    },
  })
  return mql
}

test('useTheme toggleDark flips visual polarity immediately from auto, light, and dark', async () => {
  const mql = installMockWindow(false)
  const { useTheme } = await import('../composables/useTheme')
  const theme = useTheme()

  // auto + system light -> first toggleDark() goes straight to dark
  theme.resetTheme()
  assert.equal(theme.mode.value, 'auto')
  assert.equal(theme.isDark.value, false)
  theme.toggleDark()
  assert.equal(theme.mode.value, 'dark')
  assert.equal(theme.isDark.value, true)

  // light <-> dark toggling
  theme.toggleDark()
  assert.equal(theme.mode.value, 'light')
  assert.equal(theme.isDark.value, false)
  theme.toggleDark()
  assert.equal(theme.mode.value, 'dark')
  assert.equal(theme.isDark.value, true)

  // auto + system dark -> first toggleDark() goes straight to light
  theme.resetTheme()
  mql.emit(true)
  assert.equal(theme.mode.value, 'auto')
  assert.equal(theme.isDark.value, true)
  theme.toggleDark()
  assert.equal(theme.mode.value, 'light')
  assert.equal(theme.isDark.value, false)

  // toggleMode() preserves 3-state cycle: auto -> light -> dark -> auto
  theme.resetTheme()
  assert.equal(theme.mode.value, 'auto')
  theme.toggleMode()
  assert.equal(theme.mode.value, 'light')
  theme.toggleMode()
  assert.equal(theme.mode.value, 'dark')
  theme.toggleMode()
  assert.equal(theme.mode.value, 'auto')
})

test('cycleThemeMode and resolveEffectiveTheme preserve 3-state semantics', () => {
  assert.equal(cycleThemeMode('auto'), 'light')
  assert.equal(cycleThemeMode('light'), 'dark')
  assert.equal(cycleThemeMode('dark'), 'auto')
  assert.equal(resolveEffectiveTheme('auto', true), 'dark')
  assert.equal(resolveEffectiveTheme('auto', false), 'light')
  assert.equal(resolveEffectiveTheme('light', true), 'light')
  assert.equal(resolveEffectiveTheme('dark', false), 'dark')
})
