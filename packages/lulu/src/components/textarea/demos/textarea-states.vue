<script setup lang="ts">
import LuTextarea from '@vue-static-template/lulu/LuTextarea.vue'
</script>

<template>
  <div class="demo-stack demo-narrow">
    <LuTextarea size="sm" label="紧凑尺寸 (sm)" name="demoSm" :rows="2" placeholder="适合侧边栏与紧凑面板备注..." />
    <LuTextarea size="lg" label="大号尺寸 (lg)" name="demoLg" :rows="2" placeholder="适合长文摘要或编辑区..." />
    <LuTextarea label="审核备注" name="demoReason" :rows="3" error="退回原因至少需要填写 10 个字符" />
    <LuTextarea label="只读归档记录" name="demoArchive" :rows="2" value="已完成全量静态构建验证。" :disabled="true" />
  </div>
</template>

<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 14px; }
.demo-narrow { max-width: 520px; }
</style>
