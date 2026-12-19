<script setup lang="ts">
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'
import type { LuIconName } from '@vue-static-template/lulu/utils/icons'

const icons: readonly LuIconName[] = [
  'sun', 'moon', 'palette', 'search', 'copy', 'check', 'code', 'panel-right',
  'menu', 'x', 'settings', 'zap', 'layers', 'terminal', 'shield-check', 'layout-grid',
  'plus', 'download', 'refresh-cw', 'external-link', 'info', 'check-circle', 'alert-triangle', 'alert-circle',
]
</script>

<template>
  <div class="icon-grid">
    <div v-for="ic in icons" class="icon-cell">
      <LuIcon :name="ic" :size="20" />
      <span class="icon-cell-name">{{ ic }}</span>
    </div>
  </div>
</template>

<style scoped>
.icon-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)); gap: 10px; }
.icon-cell {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 14px 8px; border: 1px solid var(--ui-light-border, #ededef);
  border-radius: var(--ui-radius, 4px); background-color: var(--ui-white, #ffffff);
  color: var(--ui-heading, #1e2433);
}
.icon-cell-name { font-family: var(--ui-font-mono); font-size: 11px; color: var(--ui-gray, #767f90); }
</style>
