<script setup lang="ts">
import { definePageMeta, href } from 'vite-plugin-vue-static'
import LuButton from '@vue-static-template/lulu/LuButton.vue'

definePageMeta({
  title: '页面未找到 — LuLu Static',
  description: '请求的静态页面不存在。',
  lang: 'zh-CN',
})
</script>

<template>
  <div class="page-container not-found">
    <p class="not-found-code">404</p>
    <h1 class="not-found-title">未找到对应页面</h1>
    <p class="not-found-desc">当前路径未命中任何静态页面或组件文档，你可以返回首页或继续浏览组件目录。</p>
    <div class="not-found-actions">
      <LuButton variant="primary" :href="href('/')">返回概览首页</LuButton>
      <LuButton :href="href('/components/')">浏览 54 个组件</LuButton>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  padding: 96px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.not-found-code {
  margin: 0;
  font-family: var(--ui-font-mono);
  font-size: 48px;
  font-weight: 700;
  color: var(--ui-blue, #2a80eb);
  line-height: 1;
}

.not-found-title {
  margin: 0;
  font-family: var(--ui-font-display);
  font-size: 24px;
  color: var(--ui-heading, #1e2433);
}

.not-found-desc {
  margin: 0;
  max-width: 48ch;
  color: var(--ui-gray, #767f90);
}

.not-found-actions {
  display: flex;
  gap: 12px;
  padding-top: 8px;
}
</style>
