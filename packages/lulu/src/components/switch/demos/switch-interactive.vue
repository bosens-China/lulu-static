<script setup lang="ts">
import LuSwitch from 'lulu-for-vuestatic/LuSwitch.vue'
</script>

<template>
  <div class="demo-stack">
    <LuSwitch size="sm" label="紧凑开关（sm）" :checked="true" :show-status="true" />
    <LuSwitch label="启用静态资源预加载（md）" :checked="true" :show-status="true" />
    <LuSwitch size="lg" label="大号开关（lg）" :checked="false" :show-status="true" />
    <LuSwitch label="禁用状态（不可切换）" :checked="false" :disabled="true" :show-status="true" />
  </div>
</template>

<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 14px; }
</style>
