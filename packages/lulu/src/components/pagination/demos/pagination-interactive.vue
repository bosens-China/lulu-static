<script setup lang="ts">
import { ref } from 'vue'
import LuPagination from '@vue-static-template/lulu/LuPagination.vue'

const currentPageLabel = ref('当前第 1 页')

function onPageChange(page: number) {
  currentPageLabel.value = '当前第 ' + page + ' 页（共 13 页）'
}
</script>

<template>
  <div class="demo-stack">
    <LuPagination :total="128" :page-size="10" :current-page="1" @change="onPageChange" />
    <p class="demo-note">{{ currentPageLabel }}</p>
    <LuPagination size="sm" :total="64" :page-size="10" :current-page="2" />
    <LuPagination size="lg" :total="64" :page-size="10" :current-page="2" />
  </div>
</template>

<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; }
.demo-note { margin: 0; font-size: 13px; color: var(--ui-gray, #767f90); font-variant-numeric: tabular-nums; }
</style>
