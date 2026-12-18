import { ref } from 'vue'

export type LuLightTipVariant = 'default' | 'success' | 'danger' | 'loading'

const PORTAL_ID = 'lu-lighttip-global-portal'
let dismissTimer: number | undefined
let activeDismiss: (() => void) | null = null

function clearDismissTimer() {
  if (dismissTimer !== undefined && typeof window !== 'undefined') {
    window.clearTimeout(dismissTimer)
    dismissTimer = undefined
  }
}

function dismissGlobalPortal() {
  clearDismissTimer()
  const portal = typeof document !== 'undefined' ? document.getElementById(PORTAL_ID) : null
  if (portal) {
    portal.style.display = 'none'
  }
  const onDismiss = activeDismiss
  activeDismiss = null
  onDismiss?.()
}

function ensurePortal(): HTMLDivElement | null {
  if (typeof document === 'undefined') {
    return null
  }
  let el = document.getElementById(PORTAL_ID) as HTMLDivElement | null
  if (!el) {
    el = document.createElement('div')
    el.id = PORTAL_ID
    el.setAttribute('role', 'status')
    el.setAttribute('aria-live', 'polite')
    el.style.position = 'fixed'
    el.style.top = '22px'
    el.style.left = '50%'
    el.style.transform = 'translateX(-50%)'
    el.style.zIndex = 'calc(var(--ui-z-index, 100) + 1100)'
    el.style.display = 'none'
    el.style.alignItems = 'center'
    el.style.gap = '10px'
    el.style.maxWidth = 'calc(100vw - 32px)'
    el.style.padding = '10px 18px'
    el.style.borderRadius = 'var(--lu-light-tip-radius, var(--ui-radius, 4px))'
    el.style.fontSize = 'var(--ui-font, 14px)'
    el.style.fontWeight = '500'
    el.style.lineHeight = '1.45'
    el.style.boxShadow = 'var(--ui-shadow-md, 0 8px 24px rgba(15, 23, 42, 0.16))'
    el.style.cursor = 'pointer'
    el.addEventListener('click', () => {
      dismissGlobalPortal()
    })
    document.body.appendChild(el)
  }
  return el
}

function getToneStyles(variant: LuLightTipVariant): { bg: string; color: string } {
  if (variant === 'success') {
    return { bg: 'var(--ui-green, #1cad70)', color: '#ffffff' }
  }
  if (variant === 'danger') {
    return { bg: 'var(--ui-red, #eb4646)', color: '#ffffff' }
  }
  if (variant === 'loading') {
    return { bg: 'var(--ui-blue, #2a80eb)', color: '#ffffff' }
  }
  return { bg: 'var(--ui-tip-bg, #18181b)', color: 'var(--ui-tip-text, #fafafa)' }
}

/**
 * Imperative LuLu Edge LightTip composable.
 * Enables any page, button, form submission, or DemoBlock copy action to show
 * accessible floating notifications without coupling to an embedded trigger button.
 */
export function useLightTip() {
  const visible = ref(false)
  const lastMessage = ref('')

  function resetLocal() {
    visible.value = false
  }

  function hide() {
    visible.value = false
    dismissGlobalPortal()
  }

  function show(message: string, variant: LuLightTipVariant = 'default', duration = 2600) {
    if (activeDismiss && activeDismiss !== resetLocal) {
      activeDismiss()
    }
    activeDismiss = resetLocal
    lastMessage.value = message
    visible.value = true
    const portal = ensurePortal()
    if (portal) {
      const tone = getToneStyles(variant)
      portal.style.backgroundColor = tone.bg
      portal.style.color = tone.color
      portal.textContent = message
      portal.style.display = 'inline-flex'
    }
    clearDismissTimer()
    if (duration > 0 && typeof window !== 'undefined') {
      dismissTimer = window.setTimeout(() => {
        hide()
      }, duration)
    }
  }

  function success(message: string, duration = 2400) {
    show(message, 'success', duration)
  }

  function danger(message: string, duration = 3000) {
    show(message, 'danger', duration)
  }

  function error(message: string, duration = 3000) {
    show(message, 'danger', duration)
  }

  function loading(message: string, duration = 0) {
    show(message, 'loading', duration)
  }

  return {
    visible,
    lastMessage,
    show,
    success,
    danger,
    error,
    loading,
    hide,
  }
}
