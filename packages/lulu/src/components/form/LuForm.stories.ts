import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuForm from './LuForm.vue'
import LuInput from '../input/LuInput.vue'
import LuCheckbox from '../checkbox/LuCheckbox.vue'

const meta: Meta<typeof LuForm> = {
  title: '表单/LuForm',
  component: LuForm,
  tags: ['autodocs'],
  argTypes: {
    validateOn: { control: 'select', options: ['blur', 'input', 'submit'] },
    showSummary: { control: 'boolean' },
    showReset: { control: 'boolean' },
  },
  args: {
    validateOn: 'blur',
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
    components: { LuForm, LuInput, LuCheckbox },
    setup: () => ({ args }),
    template: `
      <div style="max-width:460px;">
        <LuForm v-bind="args">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <LuInput label="账号邮箱" name="email" type="email" :required="true" placeholder="name@company.com" />
            <LuInput label="登录密码" name="password" type="password" :required="true" :minlength="6" placeholder="至少 6 位" />
            <LuInput label="确认密码" name="confirmPassword" type="password" :required="true" match-field="password" placeholder="再次输入以触发跨字段比对" />
            <LuCheckbox name="agree" label="同意服务协议" :required="true" />
          </div>
        </LuForm>
      </div>
    `,
  }),
}
