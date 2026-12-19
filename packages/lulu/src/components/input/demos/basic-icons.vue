<script setup lang="ts">
import { ref } from 'vite-plugin-vue-static'
import LuInput from '@vue-static-template/lulu/LuInput.vue'

const keyword = ref('')
</script>

<template>
  <div class="demo-stack demo-narrow">
    <LuInput
      v-model="keyword"
      label="实时检索（v-model + clearable）"
      name="demoQ"
      type="search"
      inputmode="search"
      prefix-icon="search"
      :clearable="true"
      placeholder="输入关键词试试实时响应与一键清空..."
      :hint="keyword ? '' : '支持 v-model 双向绑定与 @input / @clear 事件'"
    />
    <p v-show="keyword" class="demo-search-echo">当前搜索词：<code>{{ keyword }}</code></p>
    <LuInput label="联系邮箱" name="demoEmail" type="email" autocomplete="email" inputmode="email" placeholder="dev@lulu.ui" />
    <LuInput label="项目仓库域名" name="demoDomain" inputmode="url" placeholder="docs.example.com">
      <template #prefix>https://</template>
      <template #suffix>.io</template>
    </LuInput>
  </div>
</template>

<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 14px; }
.demo-narrow { max-width: 520px; }
.demo-search-echo { margin: -6px 0 0; font-size: 12.5px; color: var(--ui-gray, #767f90); }
.demo-search-echo code { color: var(--ui-blue, #2a80eb); font-family: var(--ui-font-mono, monospace); }
</style>
