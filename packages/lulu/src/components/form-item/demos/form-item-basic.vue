<script setup lang="ts">
import { ref } from 'vite-plugin-vue-static'
import LuForm from '@vue-static-template/lulu/LuForm.vue'
import LuFormItem from '@vue-static-template/lulu/LuFormItem.vue'
import LuInput from '@vue-static-template/lulu/LuInput.vue'
import LuSelect from '@vue-static-template/lulu/LuSelect.vue'

const deployRegions = [
  { value: 'shanghai', label: '华东 · 上海' },
  { value: 'beijing', label: '华北 · 北京' },
  { value: 'shenzhen', label: '华南 · 深圳' },
]

const submitNote = ref('点击「保存配置」体验 LuForm + LuFormItem + 原子控件组合校验。')

function onValidSubmit() {
  submitNote.value = '配置校验通过，已触发 @validSubmit。'
}

function onInvalidSubmit(msg: string) {
  submitNote.value = '校验失败：' + msg
}
</script>

<template>
  <div class="demo-fi-wrap">
    <LuForm submit-text="保存配置" @valid-submit="onValidSubmit" @invalid-submit="onInvalidSubmit">
      <LuFormItem label="项目标识" :required="true" hint="仅用于原子组合：LuInput 无需再传 label/hint">
        <LuInput name="slug" lu-type="slug" :required="true" placeholder="例如：lulu-docs" />
      </LuFormItem>

      <LuFormItem label="部署区域" :required="true">
        <LuSelect name="region" :options="deployRegions" value="shanghai" :required="true" />
      </LuFormItem>

      <LuFormItem label="联系邮箱" :required="true" error="静态错误态演示：请包含 @ 域名">
        <LuInput name="email" type="email" value="invalid@" autocomplete="email" />
      </LuFormItem>

      <LuFormItem label="构建产物目录" layout="horizontal" label-width="104px" hint="窄屏下自动回退为垂直排布">
        <LuInput name="outDir" value="dist" size="sm" />
      </LuFormItem>
    </LuForm>
    <p class="demo-fi-note">{{ submitNote }}</p>
  </div>
</template>

<style scoped>
.demo-fi-wrap {
  max-width: 520px;
}

.demo-fi-note {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--ui-gray, #767f90);
}
</style>
