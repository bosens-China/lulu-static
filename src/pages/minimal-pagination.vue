<script setup lang="ts">
import { definePageMeta } from 'vite-plugin-vue-static'
import LuPagination from '@vue-static-template/lulu/LuPagination.vue'

definePageMeta({
  title: '单组件最小引入验证：LuPagination（按需交互）',
  description: '独立脱离站点布局壳，仅按需引入 LuPagination.vue，用于验证单交互组件按需输出体积。',
  lang: 'zh-CN',
})
</script>

<template>
  <main class="minimal-shell">
    <p class="minimal-kicker">按需加载对照组 B · 仅引入 @vue-static-template/lulu/LuPagination.vue</p>
    <h1 class="minimal-title">LuPagination 单交互组件最小页</h1>
    <p class="minimal-desc">
      本页位于站点 layout 之外，仅导入 LuPagination.vue 一个交互组件。构建输出仅包含分页器自身样式与细粒度分页脚本，无 Vue 运行时与其余 38 个组件代码。
    </p>
    <div class="minimal-stage">
      <LuPagination :total="180" :page-size="10" :current-page="4" />
    </div>
    <p class="minimal-back">
      <a href="./index.html">← 返回概览首页</a>
    </p>
  </main>
</template>

<style scoped>
.minimal-shell {
  max-width: 720px;
  margin: 64px auto;
  padding: 32px 24px;
  font-family: system-ui, -apple-system, sans-serif;
  color: #4c5161;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.minimal-kicker {
  margin: 0;
  font-size: 13px;
  color: #767f90;
}

.minimal-title {
  margin: 0;
  font-size: 26px;
  color: #1e2433;
}

.minimal-desc {
  margin: 0;
  line-height: 1.65;
}

.minimal-stage {
  padding: 20px;
  border: 1px solid #d0d0d5;
  border-radius: 4px;
}

.minimal-back {
  margin: 8px 0 0;
  font-size: 14px;
}
</style>
