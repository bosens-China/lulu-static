<script setup lang="ts">
import LuDrawer from 'lulu-for-vuestatic/LuDrawer.vue'
import { useLightTip } from 'lulu-for-vuestatic/composables/useLightTip'

const tip = useLightTip()

function onConfirm() {
  tip.success('已确认执行抽屉配置')
}
</script>

<template>
  <div class="demo-row">
    <LuDrawer
      title="构建配置检查"
      description="核对本次静态站发布参数"
      placement="right"
      size="md"
      :show-footer="true"
      trigger-label="打开右侧抽屉"
      trigger-variant="primary"
      trigger-icon="panel-right"
      @confirm="onConfirm"
    >
      <p class="demo-copy">基于原生 &lt;dialog&gt; 实现，天然具备 Focus Trap、Esc 退出与背景磨砂遮罩。</p>
    </LuDrawer>

    <LuDrawer title="站点导航目录" placement="left" size="sm" trigger-label="左侧导航抽屉" trigger-icon="menu">
      <p class="demo-copy">适合移动端菜单或复杂表单的筛选侧栏。</p>
    </LuDrawer>
  </div>
</template>

<style scoped>
.demo-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.demo-copy { margin: 0; font-size: 14px; line-height: 1.65; color: var(--ui-dark, #4c5161); }
</style>
