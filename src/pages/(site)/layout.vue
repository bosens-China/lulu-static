<script setup lang="ts">
import LuConfigProvider from '@vue-static-template/lulu/LuConfigProvider.vue'
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuLayout from '@vue-static-template/lulu/LuLayout.vue'
import LuSpace from '@vue-static-template/lulu/LuSpace.vue'
import LuDrawer from '@vue-static-template/lulu/LuDrawer.vue'
import BrandLogo from '@/components/BrandLogo.vue'
import SiteSearch from '@/components/SiteSearch.vue'
import HeaderThemeToggle from '@/components/HeaderThemeToggle.vue'
import ThemeCustomizerDrawer from '@/components/ThemeCustomizerDrawer.vue'
import SiteFooter from '@/components/SiteFooter.vue'

const { currentPath = '/', rootPrefix = './' } = defineProps<{
  currentPath?: string
  pageTitle?: string
  rootPrefix?: string
}>()

defineSlots<{
  default?: () => unknown
}>()

const homeHref = `${rootPrefix}index.html`
const guideHref = `${rootPrefix}guide/index.html`
const componentsHref = `${rootPrefix}components/index.html`
const isHome = currentPath === '/' || currentPath === '/index.html'
const isGuide = currentPath.startsWith('/guide')
const isComponents = currentPath.startsWith('/components')
const showHeaderMobileNav = !isGuide && !isComponents
const showOuterFooter = !isGuide && !isComponents
</script>

<template>
  <LuConfigProvider tag="div" class="site-shell">
    <LuLayout :sticky-header="true" :sticky-sider="false" :bordered="true" min-height="100vh">
      <template #header>
        <div class="site-header-inner">
          <LuSpace size="lg" align="center" :wrap="false" class="site-header-left">
            <a :href="homeHref" class="site-brand">
              <BrandLogo :size="26" />
              <span class="site-brand-text">LuLu Static</span>
            </a>

            <nav class="site-nav" aria-label="主导航">
              <a :href="homeHref" class="site-nav-link" :class="isHome ? 'site-nav-link--active' : undefined">概览</a>
              <a :href="guideHref" class="site-nav-link" :class="isGuide ? 'site-nav-link--active' : undefined">指南</a>
              <a
                :href="componentsHref"
                class="site-nav-link"
                :class="isComponents ? 'site-nav-link--active' : undefined"
              >
                组件
              </a>
            </nav>
          </LuSpace>

          <LuSpace :size="6" align="center" :wrap="false" class="site-header-right">
            <SiteSearch :root-prefix="rootPrefix" />
            <HeaderThemeToggle />
            <ThemeCustomizerDrawer />
            <LuButton
              class="site-github-link"
              variant="ghost"
              icon="github"
              :icon-only="true"
              href="https://github.com/bosens-China/lulu-static"
              target="_blank"
              aria-label="访问 GitHub 仓库"
            />
            <span v-if="showHeaderMobileNav" class="site-mobile-drawer">
              <LuDrawer
                title="导航菜单"
                placement="left"
                width="280px"
                trigger-icon="menu"
                :trigger-icon-only="true"
                trigger-variant="ghost"
                trigger-aria-label="打开导航菜单"
              >
                <nav class="site-mobile-nav" aria-label="移动端主导航">
                  <a :href="homeHref" class="site-mobile-link" :class="isHome ? 'site-mobile-link--active' : undefined">概览</a>
                  <a :href="guideHref" class="site-mobile-link">使用指南</a>
                  <a :href="componentsHref" class="site-mobile-link">组件总览</a>
                </nav>
              </LuDrawer>
            </span>
          </LuSpace>
        </div>
      </template>

      <main class="site-main">
        <slot />
      </main>

      <template #footer><SiteFooter v-if="showOuterFooter" /></template>
    </LuLayout>
  </LuConfigProvider>
</template>

<style>
@import '../../../packages/lulu/src/tokens.css';

:root {
  --site-header-height: 60px;
}

@media (max-width: 768px) {
  :root {
    --site-header-height: 54px;
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: var(--ui-page-bg, #ffffff);
  color: var(--ui-dark, #4c5161);
  font-family: var(--ui-font-sans);
  font-size: 15px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

@supports not selector(::-webkit-scrollbar) {
  html,
  body {
    scrollbar-width: thin;
    scrollbar-color: var(--ui-scrollbar-thumb, rgba(24, 24, 27, 0.18)) var(--ui-scrollbar-track, transparent);
  }
}

html::-webkit-scrollbar,
body::-webkit-scrollbar {
  width: calc(var(--ui-scrollbar-size, 6px) + 2px);
  height: calc(var(--ui-scrollbar-size, 6px) + 2px);
}

html::-webkit-scrollbar-track,
body::-webkit-scrollbar-track {
  background: var(--ui-scrollbar-track, transparent);
}

html::-webkit-scrollbar-thumb,
body::-webkit-scrollbar-thumb {
  border-radius: var(--ui-scrollbar-radius, 999px);
  border: 1px solid transparent;
  background-clip: padding-box;
  background-color: var(--ui-scrollbar-thumb, rgba(24, 24, 27, 0.18));
}

html::-webkit-scrollbar-thumb:hover,
body::-webkit-scrollbar-thumb:hover {
  background-color: var(--ui-scrollbar-thumb-hover, rgba(24, 24, 27, 0.34));
}

html::-webkit-scrollbar-button,
body::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

html::-webkit-scrollbar-corner,
body::-webkit-scrollbar-corner {
  background: transparent;
}

a {
  color: var(--ui-blue, #2a80eb);
}

code,
pre {
  font-family: var(--ui-font-mono);
}

.page-container {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}

.page-section {
  padding: 44px 0;
}

.page-section + .page-section {
  border-top: 1px solid var(--ui-light-border, #ededef);
}

.section-heading {
  margin: 0 0 8px;
  font-family: var(--ui-font-display);
  font-size: clamp(1.3rem, 2.1vw, 1.65rem);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--ui-heading, #1e2433);
  text-wrap: balance;
}

.section-lead {
  margin: 0 0 22px;
  max-width: 64ch;
  font-size: 14.5px;
  color: var(--ui-gray, #767f90);
}

@media (max-width: 768px) {
  .page-container { padding: 0 16px; }
  .page-section { padding: 30px 0; }
}
</style>

<style scoped>
.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--ui-page-bg, #ffffff);
}

.site-header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
  height: var(--site-header-height, 60px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.site-header-left {
  display: flex;
  align-items: center;
  gap: 28px;
  min-width: 0;
}

.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--ui-font-display);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ui-heading, #1e2433);
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;

  &:focus-visible { outline: 2px solid var(--ui-blue, #2a80eb); outline-offset: 4px; border-radius: 4px; }
}

.site-nav { display: flex; align-items: center; gap: 22px; }

.site-nav-link {
  padding: 6px 2px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ui-gray, #767f90);
  text-decoration: none;
  white-space: nowrap;
  transition: color var(--ui-animate-time, 0.2s) ease;

  &:hover { color: var(--ui-heading, #1e2433); }
  &:focus-visible { outline: 2px solid var(--ui-blue, #2a80eb); outline-offset: 4px; border-radius: 3px; }
  &.site-nav-link--active { color: var(--ui-blue, #2a80eb); font-weight: 600; }
}

.site-header-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.site-github-link { --lu-button-height: 36px; --lu-button-icon-size: 18px; }
.site-mobile-drawer { display: none; align-items: center; }
.site-mobile-nav { display: flex; flex-direction: column; gap: 4px; }

.site-mobile-link {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  border-radius: var(--ui-radius, 4px);
  font-size: 15px;
  font-weight: 500;
  color: var(--ui-dark, #4c5161);
  text-decoration: none;
  &:hover { background-color: var(--ui-list-hover, #f0f7ff); color: var(--ui-blue, #2a80eb); }
}

.site-mobile-link--active {
  background-color: var(--ui-list-selected, #e0f0ff);
  color: var(--ui-blue, #2a80eb);
  font-weight: 600;
}

.site-main { flex: 1 1 auto; width: 100%; max-width: 100%; min-width: 0; }

@media (max-width: 768px) {
  .site-header-inner { padding: 0 14px; gap: 10px; }
  .site-brand-text { display: none; }
  .site-nav { display: none; }
  .site-mobile-drawer { display: inline-flex; }
}
</style>
