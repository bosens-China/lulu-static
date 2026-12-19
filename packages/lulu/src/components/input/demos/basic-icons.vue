<script setup lang="ts">
import LuInput from '@vue-static-template/lulu/LuInput.vue'
</script>

<template>
  <div class="demo-stack demo-narrow">
    <LuInput label="组件检索" name="demoQ" type="search" inputmode="search" prefix-icon="search" placeholder="输入关键词..." />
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
</style>
