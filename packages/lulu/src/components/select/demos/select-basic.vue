<script setup lang="ts">
import LuSelect from '@vue-static-template/lulu/LuSelect.vue'

const envOptions = [
  { value: 'prod', label: '生产环境 (Production)' },
  { value: 'staging', label: '预发环境 (Staging)' },
  { value: 'preview', label: '预览分支 (Preview)' },
  { value: 'legacy', label: '已归档节点（禁用）', disabled: true },
]
</script>

<template>
  <div class="demo-stack demo-narrow">
    <LuSelect size="sm" label="紧凑尺寸 (sm)" name="demoEnvSm" :options="envOptions" value="preview" />
    <LuSelect label="目标部署环境 (md)" name="demoEnv" :options="envOptions" value="prod" hint="默认仅构建变更页面" />
    <LuSelect size="lg" label="大号尺寸 (lg)" name="demoEnvLg" :options="envOptions" value="staging" />
  </div>
</template>

<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 14px; }
.demo-narrow { max-width: 520px; }
</style>
