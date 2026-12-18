import { computed, ref, watch } from 'vue'
import {
  LU_THEME_PRESETS,
  buildThemeCssSnippet,
  cycleThemeMode,
  getThemePreset,
  resolveEffectiveTheme,
  type LuThemeMode,
  type LuThemePreset,
} from '../utils/theme'

export { LU_THEME_PRESETS }
export type { LuThemeMode, LuThemePreset }

const MODE_STORAGE_KEY = 'lulu-theme-mode'
const VARS_STORAGE_KEY = 'lulu-theme-vars'
const LEGACY_VARS_STORAGE_KEY = 'lulu-vst-custom-vars'
const PRESET_STORAGE_KEY = 'lulu-theme-preset'
const SYNC_EVENT_NAME = 'lulu-theme-updated'

const DEFAULT_PRESET_ID = 'lulu-blue'
const DEFAULT_RADIUS = 4
const DEFAULT_COMPONENT_HEIGHT = 40
const DEFAULT_FONT_SIZE = 14
const CUSTOM_VAR_KEYS = ['--ui-blue', '--ui-dark-blue', '--ui-radius', '--ui-component-height', '--ui-font'] as const

interface ThemeSyncDetail {
  mode?: LuThemeMode
  presetId?: string
  radius?: number
  componentHeight?: number
  fontSize?: number
}

function isDefaultCustomization(presetId: string, radius: number, height: number, fontSize: number): boolean {
  return (
    presetId === DEFAULT_PRESET_ID &&
    radius === DEFAULT_RADIUS &&
    height === DEFAULT_COMPONENT_HEIGHT &&
    fontSize === DEFAULT_FONT_SIZE
  )
}

function getSystemPrefersDark(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches
}

function readStoredMode(): LuThemeMode {
  if (typeof window === 'undefined') return 'auto'
  try {
    const saved = window.localStorage.getItem(MODE_STORAGE_KEY)
    return saved === 'auto' || saved === 'dark' || saved === 'light' ? saved : 'auto'
  } catch {
    return 'auto'
  }
}

function readStoredPreset(): string {
  if (typeof window === 'undefined') return DEFAULT_PRESET_ID
  try {
    return window.localStorage.getItem(PRESET_STORAGE_KEY) ?? DEFAULT_PRESET_ID
  } catch {
    return DEFAULT_PRESET_ID
  }
}

function readStoredNumber(varName: string, fallback: number): number {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(VARS_STORAGE_KEY)
    if (!raw) return fallback
    const val = (JSON.parse(raw) as Record<string, string>)[varName]
    if (!val) return fallback
    const num = parseInt(val, 10)
    return Number.isFinite(num) ? num : fallback
  } catch {
    return fallback
  }
}

function createThemeStore() {
  const mode = ref<LuThemeMode>(readStoredMode())
  const systemDark = ref<boolean>(getSystemPrefersDark())
  const presetId = ref<string>(readStoredPreset())
  const radius = ref<number>(readStoredNumber('--ui-radius', DEFAULT_RADIUS))
  const componentHeight = ref<number>(readStoredNumber('--ui-component-height', DEFAULT_COMPONENT_HEIGHT))
  const fontSize = ref<number>(readStoredNumber('--ui-font', DEFAULT_FONT_SIZE))

  const resolvedMode = computed<'light' | 'dark'>(() => resolveEffectiveTheme(mode.value, systemDark.value))
  const isDark = computed(() => resolvedMode.value === 'dark')
  const activePreset = computed(() => getThemePreset(presetId.value))
  const modeLabel = computed(() => {
    if (mode.value === 'auto') return '跟随系统'
    return mode.value === 'dark' ? '深色模式' : '浅色模式'
  })

  const cssSnippet = computed(() =>
    buildThemeCssSnippet({
      mode: mode.value,
      presetId: presetId.value,
      radius: radius.value,
      componentHeight: componentHeight.value,
      fontSize: fontSize.value,
    }),
  )

  const getStateSignature = () =>
    `${mode.value}|${presetId.value}|${radius.value}|${componentHeight.value}|${fontSize.value}`

  let lastAppliedSignature = getStateSignature()
  let syncingFromExternal = false

  function applyDom(hasCustomVars: boolean): Record<string, string> | null {
    if (typeof window === 'undefined') return null
    const root = document.documentElement
    const effective = resolveEffectiveTheme(mode.value, systemDark.value)
    const dark = effective === 'dark'
    root.classList.toggle('dark', dark)
    root.dataset.theme = effective
    root.dataset.luTheme = effective
    root.dataset.themeMode = mode.value

    if (hasCustomVars) {
      const preset = getThemePreset(presetId.value)
      const vars: Record<string, string> = {
        '--ui-blue': dark ? preset.darkBlue : preset.lightBlue,
        '--ui-dark-blue': dark ? preset.darkDarkBlue : preset.lightDarkBlue,
        '--ui-radius': `${radius.value}px`,
        '--ui-component-height': `${componentHeight.value}px`,
        '--ui-font': `${fontSize.value}px`,
      }
      for (const [key, val] of Object.entries(vars)) {
        root.style.setProperty(key, val)
      }
      return vars
    }

    for (const key of CUSTOM_VAR_KEYS) {
      root.style.removeProperty(key)
    }
    return null
  }

  function applyToDocument(broadcast = true, persist = true) {
    lastAppliedSignature = getStateSignature()
    if (typeof window === 'undefined') return

    const hasCustomVars = !isDefaultCustomization(
      presetId.value,
      radius.value,
      componentHeight.value,
      fontSize.value,
    )
    const vars = applyDom(hasCustomVars)

    if (persist) {
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, mode.value)
        if (hasCustomVars && vars) {
          window.localStorage.setItem(PRESET_STORAGE_KEY, presetId.value)
          window.localStorage.setItem(VARS_STORAGE_KEY, JSON.stringify(vars))
        } else {
          window.localStorage.removeItem(PRESET_STORAGE_KEY)
          window.localStorage.removeItem(VARS_STORAGE_KEY)
          window.localStorage.removeItem(LEGACY_VARS_STORAGE_KEY)
        }
      } catch {
        // ignore private storage restrictions
      }
    }

    if (broadcast) {
      window.dispatchEvent(
        new CustomEvent<ThemeSyncDetail>(SYNC_EVENT_NAME, {
          detail: {
            mode: mode.value,
            presetId: presetId.value,
            radius: radius.value,
            componentHeight: componentHeight.value,
            fontSize: fontSize.value,
          },
        }),
      )
    }
  }

  function applyExternalState(detail: ThemeSyncDetail) {
    let changed = false
    syncingFromExternal = true
    if (detail.mode && detail.mode !== mode.value) {
      mode.value = detail.mode
      changed = true
    }
    if (detail.presetId && detail.presetId !== presetId.value) {
      presetId.value = detail.presetId
      changed = true
    }
    if (typeof detail.radius === 'number' && detail.radius !== radius.value) {
      radius.value = detail.radius
      changed = true
    }
    if (typeof detail.componentHeight === 'number' && detail.componentHeight !== componentHeight.value) {
      componentHeight.value = detail.componentHeight
      changed = true
    }
    if (typeof detail.fontSize === 'number' && detail.fontSize !== fontSize.value) {
      fontSize.value = detail.fontSize
      changed = true
    }
    syncingFromExternal = false
    if (changed) {
      applyToDocument(false, false)
    }
  }

  if (typeof window !== 'undefined' && !globalListenersBound) {
    globalListenersBound = true
    if (window.matchMedia) {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', (event: MediaQueryListEvent) => {
          systemDark.value = event.matches
          if (mode.value === 'auto') {
            applyToDocument(false, false)
          }
        })
      }
    }

    window.addEventListener(SYNC_EVENT_NAME, (event: Event) => {
      const detail = (event as CustomEvent<ThemeSyncDetail>).detail
      if (detail) applyExternalState(detail)
    })

    window.addEventListener('storage', (event: StorageEvent) => {
      if (
        event.key !== null &&
        event.key !== MODE_STORAGE_KEY &&
        event.key !== PRESET_STORAGE_KEY &&
        event.key !== VARS_STORAGE_KEY
      ) {
        return
      }
      applyExternalState({
        mode: readStoredMode(),
        presetId: readStoredPreset(),
        radius: readStoredNumber('--ui-radius', DEFAULT_RADIUS),
        componentHeight: readStoredNumber('--ui-component-height', DEFAULT_COMPONENT_HEIGHT),
        fontSize: readStoredNumber('--ui-font', DEFAULT_FONT_SIZE),
      })
    })
  }

  watch([mode, presetId, radius, componentHeight, fontSize], () => {
    if (!syncingFromExternal && getStateSignature() !== lastAppliedSignature) {
      applyToDocument(true, true)
    }
  })

  function setMode(next: LuThemeMode) {
    mode.value = next
  }

  function toggleMode() {
    mode.value = cycleThemeMode(mode.value)
  }

  function selectPreset(id: string) {
    presetId.value = id
  }

  function setRadius(next: number) {
    radius.value = Math.max(0, Math.min(16, Math.round(next)))
  }

  function setComponentHeight(next: number) {
    componentHeight.value = Math.max(32, Math.min(48, Math.round(next)))
  }

  function setFontSize(next: number) {
    fontSize.value = Math.max(12, Math.min(16, Math.round(next)))
  }

  function resetTheme() {
    syncingFromExternal = true
    mode.value = 'auto'
    presetId.value = DEFAULT_PRESET_ID
    radius.value = DEFAULT_RADIUS
    componentHeight.value = DEFAULT_COMPONENT_HEIGHT
    fontSize.value = DEFAULT_FONT_SIZE
    syncingFromExternal = false
    applyToDocument(true, true)
  }

  return {
    mode,
    resolvedMode,
    isDark,
    modeLabel,
    presetId,
    activePreset,
    radius,
    componentHeight,
    fontSize,
    cssSnippet,
    presets: LU_THEME_PRESETS,
    setMode,
    toggleMode,
    selectPreset,
    setRadius,
    setComponentHeight,
    setFontSize,
    resetTheme,
  }
}

type LuThemeStore = ReturnType<typeof createThemeStore>

let sharedThemeStore: LuThemeStore | null = null
let globalListenersBound = false

/**
 * Shared auto/light/dark theme & CSS variable customizer composable.
 * Defaults to `auto` (tracks OS prefers-color-scheme live) and compiles into
 * a deduplicated composable chunk under vite-plugin-vue-static.
 */
export function useTheme(): LuThemeStore {
  if (!sharedThemeStore) {
    sharedThemeStore = createThemeStore()
  }
  return sharedThemeStore
}
