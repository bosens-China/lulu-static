<script setup lang="ts">
import { ref } from 'vite-plugin-vue-static'
import LuForm from '@vue-static-template/lulu/LuForm.vue'
import LuInput from '@vue-static-template/lulu/LuInput.vue'
import LuCheckbox from '@vue-static-template/lulu/LuCheckbox.vue'
import { useLightTip } from '@vue-static-template/lulu/composables/useLightTip'

const tip = useLightTip()
const formStatus = ref('请尝试直接提交或输入非法格式后失焦，观察行内提示与顶部 ErrorTip。')

function onFormValid() {
  formStatus.value = '全部字段校验通过，已成功触发 @validSubmit 回调。'
  tip.success('表单校验通过，数据已提交')
}

function onFormInvalid(firstMsg: string) {
  formStatus.value = '校验未通过：' + firstMsg
  tip.error(firstMsg)
}
</script>

<template>
  <div class="demo-narrow">
    <LuForm validate-on="blur" submit-text="校验并提交" @valid-submit="onFormValid" @invalid-submit="onFormInvalid">
      <LuInput label="项目标识 (Slug)" name="slug" lu-type="slug" :required="true" placeholder="例如：lulu-docs" />
      <LuInput label="管理员邮箱" name="email" type="email" :required="true" placeholder="dev@lulu.ui" />
      <LuInput label="登录密码" name="password" type="password" lu-type="password" :minlength="6" :required="true" placeholder="至少 6 位，含字母与数字" />
      <LuInput label="确认密码" name="confirmPassword" type="password" match-field="password" match-message="两次输入的密码不一致" :required="true" placeholder="再次输入密码" />
      <div class="lu-checkbox-group" data-lu-label="启用特性" data-lu-required="true" data-lu-min-checked="2">
        <span class="demo-group-title">启用特性（至少勾选 2 项）</span>
        <div class="demo-row">
          <LuCheckbox name="features" value="dark" label="暗色主题" />
          <LuCheckbox name="features" value="storybook" label="Storybook 11" />
          <LuCheckbox name="features" value="ts" label="TypeScript 严格校验" />
        </div>
      </div>
      <LuCheckbox name="agree" label="我已阅读并同意零 VDOM 发布规范" :required="true" />
    </LuForm>
    <p class="form-status-note">{{ formStatus }}</p>
  </div>
</template>

<style scoped>
.demo-narrow { max-width: 520px; }
.demo-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.demo-group-title { display: block; margin-bottom: 8px; font-size: 13px; font-weight: 600; color: var(--ui-heading, #1e2433); }
.form-status-note { margin: 14px 0 0; font-size: 13px; color: var(--ui-gray, #767f90); }
</style>
