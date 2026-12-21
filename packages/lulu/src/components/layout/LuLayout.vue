<script setup lang="ts">
import LuScrollbar from '../scrollbar/LuScrollbar.vue'
import {
  buildSiderPersistHtml,
  deriveSiderViewTransitionIdent,
  sanitizeViewTransitionIdent,
} from '../../../dist/utils/layout.js'
import type { LuLayoutProps } from '../../../dist/types.js'

export type { LuLayoutProps }

const {
  siderWidth = '264px',
  siderPosition = 'left',
  headerOffset = '0px',
  maxWidth = '',
  stickyHeader = true,
  stickySider = true,
  bordered = true,
  minHeight = '',
  siderAriaLabel = '侧边导航',
  hideSiderOnMobile = false,
  siderPersistKey = '',
  headerTransitionName = '',
} = defineProps<LuLayoutProps>()

defineSlots<{
  header?: () => unknown
  'sider-header'?: () => unknown
  sider?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()

const siderPersistHtml = buildSiderPersistHtml(siderPersistKey)
</script>

<template>
  <div
    class="lu-layout"
    :class="[
      bordered ? 'lu-layout--bordered' : '',
      siderPosition === 'right' ? 'lu-layout--sider-right' : '',
      stickyHeader ? 'lu-layout--sticky-header' : '',
      stickySider ? 'lu-layout--sticky-sider' : '',
      maxWidth ? 'lu-layout--boxed' : '',
      hideSiderOnMobile ? 'lu-layout--hide-sider-mobile' : '',
      sanitizeViewTransitionIdent(headerTransitionName) ? 'lu-layout--vt-header' : '',
      deriveSiderViewTransitionIdent(siderPersistKey) ? 'lu-layout--vt-sider' : '',
    ]"
    :style="[
      `--_layout-sider-width: ${siderWidth}`,
      `--_layout-header-offset: ${headerOffset}`,
      maxWidth ? `--_layout-max-width: ${maxWidth}` : '',
      minHeight ? `min-height: ${minHeight}` : '',
      sanitizeViewTransitionIdent(headerTransitionName)
        ? `--_layout-header-vt: ${sanitizeViewTransitionIdent(headerTransitionName)}`
        : '',
      deriveSiderViewTransitionIdent(siderPersistKey)
        ? `--_layout-sider-vt: ${deriveSiderViewTransitionIdent(siderPersistKey)}`
        : '',
    ].filter(Boolean).join('; ')"
  >
    <header class="lu-layout-header"><slot name="header" /></header>

    <div class="lu-layout-body">
      <aside class="lu-layout-sider" :aria-label="siderAriaLabel">
        <div class="lu-layout-sider-header"><slot name="sider-header" /></div>
        <LuScrollbar tag="div" size="thin" class="lu-layout-sider-scroll"><div class="lu-sider-in"><slot name="sider" /></div></LuScrollbar>
      </aside>
      <span v-if="siderPersistHtml" class="lu-layout-sider-restore" hidden v-html="siderPersistHtml" />
      <div class="lu-layout-main"><slot /></div>
    </div>

    <footer class="lu-layout-footer"><slot name="footer" /></footer>
  </div>
</template>

<style>
::view-transition-group(.lu-layout-pin),
::view-transition-old(.lu-layout-pin),
::view-transition-new(.lu-layout-pin) {
  animation: none;
  mix-blend-mode: normal;
}

::view-transition-old(.lu-layout-pin) {
  display: none;
}
</style>

<style scoped>
.lu-layout {
  --_layout-sider-width: 264px;
  --_layout-header-offset: 0px;
  --_layout-header-vt: none;
  --_layout-sider-vt: none;
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: var(--ui-page-bg, #ffffff);
  color: var(--ui-dark, #4c5161);
}

.lu-layout--boxed {
  max-width: var(--_layout-max-width, 1440px);
  margin: 0 auto;
}

.lu-layout-header:empty,
.lu-layout-footer:empty,
.lu-layout-sider-header:empty,
.lu-sider-in:empty,
.lu-layout-sider-scroll:empty,
.lu-layout-sider-scroll:has(> .lu-sider-in:empty),
.lu-layout-sider-restore {
  display: none !important;
}

.lu-sider-in {
  display: contents;
}

.lu-layout-sider:empty,
.lu-layout-sider:not(:has(> .lu-layout-sider-header:not(:empty), > .lu-layout-sider-scroll > .lu-sider-in:not(:empty))) {
  display: none !important;
  view-transition-name: none !important;
}

.lu-layout-sider-header {
  flex-shrink: 0;
}

.lu-layout-sider-scroll {
  flex: 1 1 auto;
}

.lu-layout-sider-scroll:has(> .lu-sider-in > .lu-scrollbar) {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.lu-layout-sider-scroll > .lu-sider-in > :deep(.lu-scrollbar) {
  flex: 1 1 auto;
}

.lu-layout--vt-header > .lu-layout-header:not(:empty) {
  view-transition-name: var(--_layout-header-vt, none);
  view-transition-class: lu-layout-pin;
}

.lu-layout--vt-sider > .lu-layout-body > .lu-layout-sider:not(:empty) {
  view-transition-name: var(--_layout-sider-vt, none);
  view-transition-class: lu-layout-pin;
}

.lu-layout-header {
  z-index: 30;
  background-color: var(--lu-layout-header-bg, var(--ui-page-bg, #ffffff));
}

.lu-layout--sticky-header > .lu-layout-header {
  position: sticky;
  top: 0;
}

.lu-layout--bordered > .lu-layout-header {
  border-bottom: 1px solid var(--ui-border, #d0d0d5);
}

.lu-layout-body {
  flex: 1 1 auto;
  display: flex;
  min-width: 0;
  width: 100%;
}

.lu-layout--sider-right > .lu-layout-body {
  flex-direction: row-reverse;
}

.lu-layout-sider {
  flex: 0 0 var(--_layout-sider-width);
  width: var(--_layout-sider-width);
  min-width: 0;
  display: flex;
  flex-direction: column;
  background-color: var(--ui-light, #f7f9fa);
}

.lu-layout--sticky-sider > .lu-layout-body > .lu-layout-sider {
  position: sticky;
  top: var(--_layout-header-offset);
  align-self: flex-start;
  height: calc(100vh - var(--_layout-header-offset));
  overflow: hidden;
}

.lu-layout--bordered > .lu-layout-body > .lu-layout-sider {
  border-right: 1px solid var(--ui-border, #d0d0d5);
}

.lu-layout--bordered.lu-layout--sider-right > .lu-layout-body > .lu-layout-sider {
  border-right: 0;
  border-left: 1px solid var(--ui-border, #d0d0d5);
}

.lu-layout-main {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.lu-layout-footer {
  background-color: var(--ui-light, #f7f9fa);
}

.lu-layout--bordered > .lu-layout-footer {
  border-top: 1px solid var(--ui-border, #d0d0d5);
}

@media (max-width: 960px) {
  .lu-layout-body,
  .lu-layout--sider-right > .lu-layout-body {
    flex-direction: column;
  }

  .lu-layout-sider,
  .lu-layout--sticky-sider > .lu-layout-body > .lu-layout-sider {
    position: static;
    align-self: stretch;
    width: 100%;
    flex: 0 0 auto;
    height: auto;
    overflow: visible;
  }

  .lu-layout--bordered > .lu-layout-body > .lu-layout-sider,
  .lu-layout--bordered.lu-layout--sider-right > .lu-layout-body > .lu-layout-sider {
    border-right: 0;
    border-left: 0;
    border-bottom: 1px solid var(--ui-border, #d0d0d5);
  }

  .lu-layout--hide-sider-mobile {
    --_layout-sider-vt: none;
  }

  .lu-layout--hide-sider-mobile > .lu-layout-body > .lu-layout-sider,
  .lu-layout--hide-sider-mobile.lu-layout--vt-sider > .lu-layout-body > .lu-layout-sider:not(:empty) {
    display: none;
    view-transition-name: none;
  }
}
</style>
