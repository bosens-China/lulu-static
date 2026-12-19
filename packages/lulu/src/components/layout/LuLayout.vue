<script setup lang="ts">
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
} = defineProps<{
  siderWidth?: string
  siderPosition?: 'left' | 'right'
  headerOffset?: string
  maxWidth?: string
  stickyHeader?: boolean
  stickySider?: boolean
  bordered?: boolean
  minHeight?: string
  siderAriaLabel?: string
  hideSiderOnMobile?: boolean
}>()

defineSlots<{
  header?: () => unknown
  sider?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()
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
    ]"
    :style="[
      `--_layout-sider-width: ${siderWidth}`,
      `--_layout-header-offset: ${headerOffset}`,
      maxWidth ? `--_layout-max-width: ${maxWidth}` : '',
      minHeight ? `min-height: ${minHeight}` : '',
    ].filter(Boolean).join('; ')"
  >
    <header class="lu-layout-header"><slot name="header" /></header>

    <div class="lu-layout-body">
      <aside class="lu-layout-sider" :aria-label="siderAriaLabel"><slot name="sider" /></aside>
      <div class="lu-layout-main"><slot /></div>
    </div>

    <footer class="lu-layout-footer"><slot name="footer" /></footer>
  </div>
</template>

<style scoped>
.lu-layout {
  --_layout-sider-width: 264px;
  --_layout-header-offset: 0px;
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
.lu-layout-sider:empty,
.lu-layout-footer:empty {
  display: none;
}

.lu-layout-header {
  z-index: 30;
  background-color: color-mix(in srgb, var(--ui-page-bg, #ffffff) 92%, transparent);
  backdrop-filter: blur(10px);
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

  .lu-layout--hide-sider-mobile > .lu-layout-body > .lu-layout-sider {
    display: none;
  }
}
</style>
