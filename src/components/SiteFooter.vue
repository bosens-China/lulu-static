<script setup lang="ts">
import LuSpace from '@vue-static-template/lulu/LuSpace.vue'

const { compact = false } = defineProps<{
  compact?: boolean
}>()
</script>

<template>
  <footer v-if="compact" class="site-footer-block site-footer-block--compact">
    <div class="site-footer-inner">
      <LuSpace size="sm" align="center" class="site-footer-info">
        <span class="site-footer-brand">LuLu Static</span>
        <span aria-hidden="true">·</span>
        <span>@vue-static-template/lulu</span>
        <span aria-hidden="true">·</span>
        <span>MIT License · © 2026 yliu</span>
      </LuSpace>
    </div>
  </footer>
  <div v-else class="site-footer-block">
    <div class="site-footer-inner">
      <LuSpace size="sm" align="center" class="site-footer-info">
        <span class="site-footer-brand">LuLu Static</span>
        <span aria-hidden="true">·</span>
        <span>@vue-static-template/lulu</span>
        <span aria-hidden="true">·</span>
        <span>MIT License · © 2026 yliu</span>
      </LuSpace>
    </div>
  </div>
</template>

<style scoped>
.site-footer-block {
  flex-shrink: 0;
}

.site-footer-block--compact {
  border-top: 1px solid var(--ui-light-border, #ededef);
  background-color: var(--ui-page-bg, #ffffff);
}

.site-footer-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 18px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.site-footer-block--compact .site-footer-inner {
  max-width: none;
  margin: 0;
  padding: 18px 40px;
}

.site-footer-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ui-gray, #767f90);
}

.site-footer-brand {
  font-family: var(--ui-font-display);
  font-weight: 600;
  color: var(--ui-heading, #1e2433);
}

@media (max-width: 960px) {
  .site-footer-block--compact .site-footer-inner {
    padding: 16px;
  }
}

@media (max-width: 768px) {
  .site-footer-inner {
    padding: 16px;
  }
}
</style>
