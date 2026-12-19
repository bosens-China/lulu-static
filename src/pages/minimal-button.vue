<script setup lang="ts">
import { definePageMeta } from 'vite-plugin-vue-static'
import LuButton from '@vue-static-template/lulu/LuButton.vue'

definePageMeta({
  title: '单组件最小引入验证：LuButton（0 B JS）',
  description: '独立脱离站点布局壳，仅按需引入 LuButton.vue，用于验证 0 B JS 与单组件样式按需输出。',
  lang: 'zh-CN',
})
</script>

<template>
  <main class="minimal-shell">
    <p class="minimal-kicker">按需加载对照组 A · 仅引入 @vue-static-template/lulu/LuButton.vue</p>
    <h1 class="minimal-title">LuButton 单组件最小静态页</h1>
    <p class="minimal-desc">
      本页位于站点 layout 之外，仅导入 LuButton.vue 一个文件。编译产物严格为 0 B JS，且仅打包按钮自身样式，其余 38 个组件 0 字节进入构建输出。
    </p>
    <div class="minimal-row">
      <LuButton variant="primary">主要按钮</LuButton>
      <LuButton>默认按钮</LuButton>
      <LuButton variant="success">成功按钮</LuButton>
      <LuButton variant="danger">危险按钮</LuButton>
      <LuButton :loading="true" variant="primary">加载中</LuButton>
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

.minimal-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px 0;
}

.minimal-back {
  margin: 8px 0 0;
  font-size: 14px;
}
</style>
