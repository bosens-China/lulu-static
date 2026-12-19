<script setup lang="ts">
import { ref, useId, useTemplateRef, watch } from 'vue'
import LuIcon from '../icon/LuIcon.vue'
import LuKbd from '../kbd/LuKbd.vue'

export interface LuCommandItem {
  id: string
  title: string
  subtitle?: string
  group: string
  href?: string
  keywords?: string
}

interface CommandShortcutEntry {
  key: string
  isConnected: () => boolean
  isOpen: () => boolean
  toggle: () => void
}

interface CommandShortcutStore {
  entries: CommandShortcutEntry[]
  bound: boolean
}

const SHORTCUT_STORE_KEY = '__luCommandShortcuts__'

const {
  open,
  showTrigger = true,
  items = [],
  triggerLabel = '搜索组件...',
  placeholder = '输入组件名、中文名或场景关键词...',
  shortcut = '⌘K',
  shortcutKey,
  emptyText = '没有找到匹配的组件或内容',
  enableGlobalShortcut = true,
} = defineProps<{
  open?: boolean
  showTrigger?: boolean
  items?: readonly LuCommandItem[]
  triggerLabel?: string
  placeholder?: string
  shortcut?: string
  shortcutKey?: string
  emptyText?: string
  enableGlobalShortcut?: boolean
}>()

const emit = defineEmits<{
  select: [item: LuCommandItem]
  'update:open': [open: boolean]
}>()

const resolvedShortcut = shortcutKey !== undefined ? (shortcutKey ? `⌘${shortcutKey}` : '') : shortcut
const activeKey = shortcutKey !== undefined ? shortcutKey.toLowerCase() : 'k'
const allowGlobal = enableGlobalShortcut && activeKey.length > 0

const baseId = useId()
const listId = `${baseId}-list`
const dialogEl = useTemplateRef<HTMLDialogElement>('cmdDialog')
const inputEl = useTemplateRef<HTMLInputElement>('cmdInput')
const listEl = useTemplateRef<HTMLDivElement>('cmdList')

const isOpen = ref(false)
const activeIdx = ref(0)
const activeOptionId = ref('')
const matchCount = ref(items.length)
let backdropPressStarted = false
let handledClose = false

function isSafeHref(raw: string): boolean {
  const trimmed = raw.trim()
  if (!trimmed || trimmed.startsWith('//')) return false
  if (trimmed.startsWith('./') || trimmed.startsWith('../') || trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return true
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function visibleButtons(): HTMLButtonElement[] {
  const box = listEl.value
  return box ? Array.from(box.querySelectorAll<HTMLButtonElement>('[data-cmd-item]')).filter((btn) => !btn.hidden) : []
}

function highlightActive(index: number) {
  const btns = visibleButtons()
  if (btns.length === 0) {
    activeIdx.value = 0
    activeOptionId.value = ''
    return
  }
  const safe = ((index % btns.length) + btns.length) % btns.length
  activeIdx.value = safe
  activeOptionId.value = btns[safe].id
  btns.forEach((btn, idx) => {
    const isAct = idx === safe
    btn.classList.toggle('lu-cmd-item--active', isAct)
    btn.setAttribute('aria-selected', isAct ? 'true' : 'false')
    if (isAct) btn.scrollIntoView({ block: 'nearest' })
  })
}

function applyFilter(raw: string) {
  const q = raw.trim().toLowerCase()
  const box = listEl.value
  if (!box) return
  let count = 0
  box.querySelectorAll<HTMLButtonElement>('[data-cmd-item]').forEach((btn) => {
    const matched = !q || (btn.dataset.search ?? '').toLowerCase().includes(q)
    btn.hidden = !matched
    if (matched) count += 1
  })
  matchCount.value = count
  highlightActive(0)
}

function showDialog(): boolean {
  const dlg = dialogEl.value
  if (!dlg || dlg.open) return false
  backdropPressStarted = false
  dlg.showModal()
  isOpen.value = true
  if (inputEl.value) {
    inputEl.value.value = ''
    inputEl.value.focus()
  }
  applyFilter('')
  return true
}

function hideDialog(): boolean {
  const wasOpen = Boolean(dialogEl.value?.open || isOpen.value)
  if (dialogEl.value?.open) {
    handledClose = true
    dialogEl.value.close()
  }
  backdropPressStarted = false
  isOpen.value = false
  activeOptionId.value = ''
  return wasOpen
}

function openPalette() {
  if (showDialog()) emit('update:open', true)
}

function closePalette() {
  if (hideDialog()) emit('update:open', false)
}

function onDialogClose() {
  if (dialogEl.value?.open) return
  backdropPressStarted = false
  isOpen.value = false
  activeOptionId.value = ''
  if (handledClose) { handledClose = false; return }
  emit('update:open', false)
}

function syncOpenState(next: boolean | undefined) {
  if (next === undefined || !dialogEl.value) return
  if (next) showDialog()
  else hideDialog()
}

watch(() => open, syncOpenState, { immediate: true, flush: 'post' })

function onBackdropPointerDown(event: PointerEvent) {
  backdropPressStarted = event.target === dialogEl.value
}

function onBackdropClick(event: MouseEvent) {
  const shouldClose = backdropPressStarted && event.target === dialogEl.value
  backdropPressStarted = false
  if (shouldClose) closePalette()
}

function onInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  applyFilter(target ? target.value : '')
}

function selectByIndex(idx: number) {
  const item = items[idx]
  if (!item) return
  emit('select', item)
  closePalette()
  if (item.href && typeof window !== 'undefined' && isSafeHref(item.href)) {
    window.location.href = item.href
  }
}

function onListClick(event: MouseEvent) {
  const btn = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-cmd-item]')
  if (!btn) return
  const idx = Number(btn.dataset.idx)
  if (Number.isFinite(idx)) selectByIndex(idx)
}

function onInputKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    highlightActive(activeIdx.value + 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    highlightActive(activeIdx.value - 1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const chosen = visibleButtons()[activeIdx.value]
    if (chosen) {
      const idx = Number(chosen.dataset.idx)
      if (Number.isFinite(idx)) {
        selectByIndex(idx)
      }
    }
  }
}

if (typeof window !== 'undefined' && allowGlobal) {
  const host = window as unknown as Record<string, CommandShortcutStore | undefined>
  const store: CommandShortcutStore = host[SHORTCUT_STORE_KEY] ?? { entries: [], bound: false }
  host[SHORTCUT_STORE_KEY] = store

  store.entries.push({
    key: activeKey,
    isConnected: () => Boolean(dialogEl.value?.isConnected),
    isOpen: () => Boolean(dialogEl.value?.open),
    toggle: () => {
      if (dialogEl.value?.open) {
        closePalette()
      } else {
        openPalette()
      }
    },
  })

  if (!store.bound) {
    store.bound = true
    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if ((!event.metaKey && !event.ctrlKey) || event.shiftKey || event.altKey) return
      const pressed = event.key.toLowerCase()
      store.entries = store.entries.filter((entry) => entry.isConnected())
      const matches = store.entries.filter((entry) => entry.key === pressed)
      if (matches.length === 0) return
      const openEntry = matches.find((entry) => entry.isOpen())
      if (openEntry) {
        event.preventDefault()
        openEntry.toggle()
        return
      }
      if (typeof document !== 'undefined' && document.querySelector('dialog[open]')) return
      event.preventDefault()
      matches[matches.length - 1]?.toggle()
    })
  }
}
</script>

<template>
  <span class="lu-cmd-host">
    <button v-if="showTrigger" type="button" class="lu-cmd-trigger" aria-label="打开全局搜索" @click="openPalette">
      <LuIcon name="search" :size="15" />
      <span class="lu-cmd-trigger-text">{{ triggerLabel }}</span>
      <LuKbd v-if="resolvedShortcut" size="sm">{{ resolvedShortcut }}</LuKbd>
    </button>

    <dialog
      ref="cmdDialog"
      class="lu-cmd-dialog"
      aria-label="全局组件搜索"
      @pointerdown="onBackdropPointerDown"
      @click="onBackdropClick"
      @close="onDialogClose"
    >
      <div class="lu-cmd-panel">
        <div class="lu-cmd-searchbar">
          <LuIcon name="search" :size="17" />
          <input
            ref="cmdInput"
            type="search"
            role="combobox"
            aria-autocomplete="list"
            :aria-expanded="isOpen ? 'true' : 'false'"
            :aria-controls="listId"
            :aria-activedescendant="activeOptionId || undefined"
            class="lu-cmd-input"
            :placeholder="placeholder"
            autocomplete="off"
            aria-label="搜索组件"
            @input="onInput"
            @keydown="onInputKeydown"
          />
          <button type="button" class="lu-cmd-close" aria-label="关闭搜索" @click="closePalette">
            <LuKbd size="sm">Esc</LuKbd>
          </button>
        </div>

        <div ref="cmdList" :id="listId" class="lu-cmd-results" role="listbox" @click="onListClick">
          <button
            v-for="(item, idx) in items"
            :id="`${baseId}-opt-${idx}`"
            type="button"
            role="option"
            tabindex="-1"
            :aria-selected="idx === 0 ? 'true' : 'false'"
            class="lu-cmd-item"
            :class="idx === 0 ? 'lu-cmd-item--active' : undefined"
            data-cmd-item
            :data-idx="idx"
            :data-search="`${item.title} ${item.subtitle ?? ''} ${item.group} ${item.keywords ?? ''}`"
          >
            <span class="lu-cmd-item-main">
              <span class="lu-cmd-item-title">{{ item.title }}</span>
              <span v-if="item.subtitle" class="lu-cmd-item-sub">{{ item.subtitle }}</span>
            </span>
            <span class="lu-cmd-item-group">{{ item.group }}</span>
          </button>

          <div v-show="matchCount === 0" class="lu-cmd-empty">
            <LuIcon name="search" :size="22" />
            <p class="lu-cmd-empty-text">{{ emptyText }}</p>
          </div>
        </div>

        <footer class="lu-cmd-footer">
          <span class="lu-cmd-hint"><LuKbd size="sm">↑</LuKbd><LuKbd size="sm">↓</LuKbd> 切换</span>
          <span class="lu-cmd-hint"><LuKbd size="sm">↵</LuKbd> 跳转</span>
          <span class="lu-cmd-hint"><LuKbd size="sm">Esc</LuKbd> 关闭</span>
          <span class="lu-cmd-count">{{ matchCount }} 项</span>
        </footer>
      </div>
    </dialog>
  </span>
</template>

<style scoped>
.lu-cmd-host { display: inline-flex; align-items: center; }
.lu-cmd-trigger {
  display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 10px 0 12px;
  border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background-color: var(--ui-light, #f7f9fa); color: var(--ui-gray, #767f90);
  font-family: inherit; font-size: 13px; cursor: pointer;
  transition: border-color var(--ui-animate-time, 0.2s) ease, color var(--ui-animate-time, 0.2s) ease;
  &:hover { border-color: var(--ui-blue, #2a80eb); color: var(--ui-heading, #1e2433); }
}
.lu-cmd-trigger-text { min-width: 106px; text-align: left; }
.lu-cmd-dialog {
  width: min(580px, calc(100vw - 32px)); max-width: none; margin: 10vh auto auto; padding: 0;
  border: 1px solid var(--ui-border, #d0d0d5); border-radius: calc(var(--ui-radius, 4px) + 4px);
  background-color: var(--ui-white, #ffffff); color: var(--ui-dark, #4c5161);
  box-shadow: var(--ui-shadow-md, 0 16px 40px rgba(15, 23, 42, 0.2)); overflow: hidden;
  &::backdrop { background-color: var(--ui-backdrop, rgba(15, 23, 42, 0.45)); backdrop-filter: blur(3px); }
}
.lu-cmd-panel { display: flex; flex-direction: column; max-height: 70vh; }
.lu-cmd-searchbar {
  display: flex; align-items: center; gap: 10px; padding: 12px 16px;
  border-bottom: 1px solid var(--ui-light-border, #ededef); color: var(--ui-gray, #767f90);
}
.lu-cmd-input {
  flex: 1 1 auto; min-width: 0; border: 0; background: transparent;
  color: var(--ui-heading, #1e2433); font-family: inherit; font-size: 15px; outline: none;
  &::placeholder { color: var(--ui-dark-gray, #a2a9b6); }
}
.lu-cmd-close { border: 0; padding: 0; background: transparent; cursor: pointer; }
.lu-cmd-results { flex: 1 1 auto; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 2px; }
.lu-cmd-item {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  width: 100%; padding: 10px 12px; border: 1px solid transparent; border-radius: var(--ui-radius, 4px);
  background: transparent; color: var(--ui-dark, #4c5161); font-family: inherit; text-align: left; cursor: pointer;
  &:hover { background-color: var(--ui-list-hover, #f0f7ff); } &[hidden] { display: none; }
}
.lu-cmd-item--active {
  border-color: color-mix(in srgb, var(--ui-blue, #2a80eb) 35%, transparent);
  background-color: var(--ui-list-selected, #e0f0ff);
}
.lu-cmd-item-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.lu-cmd-item-title { font-size: 14px; font-weight: 600; color: var(--ui-heading, #1e2433); }
.lu-cmd-item-sub { font-size: 12.5px; color: var(--ui-gray, #767f90); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lu-cmd-item-group { flex-shrink: 0; font-size: 11.5px; color: var(--ui-gray, #767f90); font-family: var(--ui-font-mono, monospace); }
.lu-cmd-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 36px 16px; color: var(--ui-dark-gray, #a2a9b6); }
.lu-cmd-empty-text { margin: 0; font-size: 13.5px; color: var(--ui-gray, #767f90); }
.lu-cmd-footer {
  display: flex; align-items: center; gap: 14px; padding: 9px 16px;
  border-top: 1px solid var(--ui-light-border, #ededef); background-color: var(--ui-light, #f7f9fa);
  font-size: 12px; color: var(--ui-gray, #767f90);
}
.lu-cmd-hint { display: inline-flex; align-items: center; gap: 4px; }
.lu-cmd-count { margin-left: auto; font-family: var(--ui-font-mono, monospace); font-variant-numeric: tabular-nums; }
@media (max-width: 640px) { .lu-cmd-trigger-text { display: none; } }
</style>
