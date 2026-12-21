<script setup lang="ts">
import { computed } from 'vite-plugin-vue-static'
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'
import { useTheme } from '@vue-static-template/lulu/composables/useTheme'

const { mode, toggleMode } = useTheme()

const ariaLabel = computed(() => {
  if (mode.value === 'auto') {
    return '主题：跟随系统（点击切换为浅色模式）'
  }
  if (mode.value === 'light') {
    return '主题：浅色模式（点击切换为深色模式）'
  }
  return '主题：深色模式（点击切换为跟随系统）'
})
</script>

<template>
  <button
    type="button"
    class="header-icon-btn"
    :aria-label="ariaLabel"
    :title="ariaLabel"
    @click="toggleMode"
  >
    <span class="icon-layer icon-layer--auto" aria-hidden="true">
      <LuIcon name="monitor" :size="18" />
    </span>
    <span class="icon-layer icon-layer--light" aria-hidden="true">
      <LuIcon name="sun" :size="18" />
    </span>
    <span class="icon-layer icon-layer--dark" aria-hidden="true">
      <LuIcon name="moon" :size="18" />
    </span>
  </button>
</template>

<style scoped>
.header-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid transparent;
  border-radius: var(--ui-radius, 4px);
  background: transparent;
  color: var(--ui-dark, #4c5161);
  cursor: pointer;
  transition:
    background-color var(--ui-animate-time, 0.2s) ease,
    border-color var(--ui-animate-time, 0.2s) ease,
    color var(--ui-animate-time, 0.2s) ease;

  &:hover {
    border-color: var(--ui-light-border, #ededef);
    background-color: var(--ui-light, #f7f9fa);
    color: var(--ui-heading, #1e2433);
  }

  &:focus-visible {
    outline: 2px solid var(--ui-blue, #2a80eb);
    outline-offset: 2px;
  }
}

.icon-layer {
  display: none;
  align-items: center;
  justify-content: center;
}

:global(html:not([data-theme-mode])) .icon-layer--auto,
:global(html[data-theme-mode='auto']) .icon-layer--auto,
:global(html[data-theme-mode='light']) .icon-layer--light,
:global(html[data-theme-mode='dark']) .icon-layer--dark {
  display: inline-flex;
}
</style>
