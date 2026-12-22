import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuInput from './LuInput.vue'
import LuTextarea from '../textarea/LuTextarea.vue'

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
    name: 'projectName',
    placeholder: '请输入项目标识（如 lulu-docs）',
    size: 'md',
    prefixIcon: 'search',
    invalid: false,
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
        <LuInput size="sm" aria-label="紧凑搜索" name="s1" prefix-icon="search" placeholder="过滤组件..." />
        <LuInput size="md" aria-label="邮箱地址" name="s2" type="email" suffix-icon="check" placeholder="dev@example.com" />
        <LuInput size="lg" aria-label="密码输入" name="s3" type="password" placeholder="至少 6 位字符" :required="true" />
      </div>
    `,
  }),
}

export const TextareaSizes: Story = {
  render: () => ({
    components: { LuTextarea },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;max-width:460px;">
        <LuTextarea size="sm" aria-label="紧凑 (sm)" name="t1" :rows="2" placeholder="紧凑文本域..." />
        <LuTextarea size="md" aria-label="默认 (md)" name="t2" :rows="3" :maxlength="300" placeholder="默认文本域..." />
        <LuTextarea size="lg" aria-label="大号 (lg)" name="t3" :rows="3" placeholder="大号文本域..." />
      </div>
    `,
  }),
}
