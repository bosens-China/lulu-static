<script setup lang="ts">
import LuDialog from 'lulu-for-vuestatic/LuDialog.vue'
import { useLightTip } from 'lulu-for-vuestatic/composables/useLightTip'

const tip = useLightTip()

function onConfirm() {
  tip.success('已确认执行操作')
}
</script>

<template>
  <div class="demo-row">
    <LuDialog
      title="确认发布静态站点"
      description="本次共构建 34 个静态 HTML 页面"
      trigger-label="打开发布确认"
      trigger-variant="primary"
      confirm-text="确认发布"
      @confirm="onConfirm"
    >
      <p class="demo-copy">所有纯静态组件均保持 0 B 客户端 JS，可安全发布至 CDN。</p>
    </LuDialog>

    <LuDialog
      title="删除归档快照"
      description="此操作不可撤销"
      size="sm"
      trigger-label="危险操作弹窗"
      trigger-variant="danger"
      confirm-variant="danger"
      confirm-text="永久删除"
      @confirm="onConfirm"
    >
      <p class="demo-copy">删除后无法恢复历史构建快照，请确认不再需要该版本。</p>
    </LuDialog>
  </div>
</template>

<style scoped>
.demo-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.demo-copy { margin: 0; font-size: 14px; line-height: 1.65; color: var(--ui-dark, #4c5161); }
</style>
