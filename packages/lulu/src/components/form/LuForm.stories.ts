import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuForm from './LuForm.vue'
import LuFormItem from '../form-item/LuFormItem.vue'
import LuInput from '../input/LuInput.vue'
import LuSelect from '../select/LuSelect.vue'
import LuCheckbox from '../checkbox/LuCheckbox.vue'
import type { LuFormRules } from '../../types'

const rules: LuFormRules = {
  username: [
    { required: true, message: '请输入用户名' },
    { min: 3, message: '至少 3 个字符' },
    { trigger: 'blur', validator: async (val) => (val === 'admin' ? '用户名 admin 已被占用' : '') },
  ],
  email: [{ required: true }, { type: 'email' }],
  password: [{ required: true }, { min: 6 }],
  confirmPassword: [{ required: true }, { matchField: 'password', matchMessage: '两次密码不一致' }],
  agree: [{ required: true, message: '请先同意服务协议' }],
}

const meta: Meta<typeof LuForm> = {
  title: '表单/LuForm',
  component: LuForm,
  tags: ['autodocs'],
  argTypes: {
    validateOn: { control: 'select', options: ['blur', 'input', 'submit'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    layout: { control: 'select', options: ['vertical', 'horizontal'] },
    disabled: { control: 'boolean' },
    showSummary: { control: 'boolean' },
    showReset: { control: 'boolean' },
  },
  args: {
    validateOn: 'blur',
    size: 'md',
    layout: 'vertical',
    labelWidth: '104px',
    disabled: false,
    submitText: '校验并提交',
    resetText: '重置表单',
    showSummary: true,
    showReset: true,
  },
}

export default meta
type Story = StoryObj<typeof LuForm>

export const ValidationCheck: Story = {
  render: (args) => ({
    components: { LuForm, LuFormItem, LuInput, LuSelect, LuCheckbox },
    setup: () => ({
      args,
      rules,
      regions: [
        { value: 'shanghai', label: '华东 · 上海' },
        { value: 'beijing', label: '华北 · 北京' },
      ],
    }),
    template: `
      <div style="max-width:480px;">
        <LuForm v-bind="args" :rules="rules">
          <LuFormItem name="username" label="用户名" :required="true" hint="输入 admin 模拟异步占用">
            <LuInput name="username" placeholder="lulu-dev" />
          </LuFormItem>
          <LuFormItem name="email" label="账号邮箱" :required="true">
            <LuInput name="email" type="email" placeholder="name@company.com" />
          </LuFormItem>
          <LuFormItem name="region" label="部署区域">
            <LuSelect name="region" :options="regions" value="shanghai" />
          </LuFormItem>
          <LuFormItem name="password" label="登录密码" :required="true">
            <LuInput name="password" type="password" placeholder="至少 6 位" />
          </LuFormItem>
          <LuFormItem name="confirmPassword" label="确认密码" :required="true">
            <LuInput name="confirmPassword" type="password" placeholder="再次输入以触发跨字段比对" />
          </LuFormItem>
          <LuFormItem name="agree">
            <LuCheckbox name="agree" label="同意服务协议" />
          </LuFormItem>
        </LuForm>
      </div>
    `,
  }),
}

export const HorizontalCompact: Story = {
  args: {
    size: 'sm',
    layout: 'horizontal',
    labelWidth: '96px',
  },
  render: (args) => ({
    components: { LuForm, LuFormItem, LuInput, LuSelect },
    setup: () => ({
      args,
      regions: [
        { value: 'shanghai', label: '华东 · 上海' },
        { value: 'shenzhen', label: '华南 · 深圳' },
      ],
    }),
    template: `
      <div style="max-width:520px;">
        <LuForm v-bind="args">
          <LuFormItem name="slug" label="项目标识" :required="true">
            <LuInput name="slug" placeholder="lulu-docs" />
          </LuFormItem>
          <LuFormItem name="region" label="部署区域" :required="true">
            <LuSelect name="region" :options="regions" value="shanghai" />
          </LuFormItem>
        </LuForm>
      </div>
    `,
  }),
}
