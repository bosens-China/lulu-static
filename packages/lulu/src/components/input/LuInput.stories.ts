import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuInput from './LuInput.vue'

const meta: Meta<typeof LuInput> = {
  title: '表单/LuInput',
  component: LuInput,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'url', 'search', 'tel'] },
    inputmode: {
      control: 'select',
      options: ['none', 'text', 'tel', 'url', 'email', 'numeric', 'decimal', 'search'],
    },
    autocomplete: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: '项目名称',
    name: 'projectName',
    placeholder: '请输入项目标识（如 lulu-docs）',
    hint: '仅支持字母、数字与连字符',
    size: 'md',
    prefixIcon: 'search',
  },
}

export default meta
type Story = StoryObj<typeof LuInput>

export const Default: Story = {}

export const SizesAndIcons: Story = {
  render: () => ({
    components: { LuInput },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;max-width:420px;">
        <LuInput size="sm" label="紧凑搜索" name="s1" prefix-icon="search" placeholder="过滤组件..." />
        <LuInput size="md" label="邮箱地址" name="s2" type="email" suffix-icon="check" placeholder="dev@example.com" />
        <LuInput size="lg" label="密码输入" name="s3" type="password" placeholder="至少 6 位字符" :required="true" />
      </div>
    `,
  }),
}
