<script setup lang="ts">
import LuInput from '@vue-static-template/lulu/LuInput.vue'
</script>

<template>
  <div class="demo-stack demo-narrow">
    <LuInput size="sm" placeholder="紧凑尺寸（适合侧边栏与工具条）" aria-label="紧凑输入" />
    <LuInput label="错误状态" name="demoBad" value="invalid@" error="请输入合法的电子邮箱地址" />
    <LuInput label="只读 / 禁用" name="demoLocked" value="@vue-static-template/lulu" :disabled="true" hint="该标识创建后不可修改" />
  </div>
</template>

<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 14px; }
.demo-narrow { max-width: 520px; }
</style>
