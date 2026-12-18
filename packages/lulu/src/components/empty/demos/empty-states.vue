<script setup lang="ts">
import LuEmpty from 'lulu-for-vuestatic/LuEmpty.vue'
import LuButton from 'lulu-for-vuestatic/LuButton.vue'
</script>

<template>
  <LuEmpty icon="search" title="未找到匹配的组件" description="可尝试搜索 Button、表单、抽屉或分页。">
    <template #action>
      <LuButton size="sm" variant="primary" href="./index.html">查看全部组件</LuButton>
    </template>
  </LuEmpty>
</template>
