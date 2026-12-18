import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuProgress from './LuProgress.vue'

const meta: Meta<typeof LuProgress> = {
  title: '基础/LuProgress',
  component: LuProgress,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    variant: { control: 'select', options: ['primary', 'success', 'warning', 'danger'] },
    showValue: { control: 'boolean' },
  },
  args: {
    label: '静态产物构建进度',
    value: 72,
    variant: 'primary',
    showValue: true,
  },
}

export default meta
type Story = StoryObj<typeof LuProgress>

export const Default: Story = {}

export const SemanticTypes: Story = {
  render: () => ({
    components: { LuProgress },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;max-width:460px;">
        <LuProgress label="默认主色" :value="65" variant="primary" />
        <LuProgress label="构建通过" :value="100" variant="success" />
        <LuProgress label="配额告警" :value="82" variant="warning" />
        <LuProgress label="校验异常" :value="30" variant="danger" />
      </div>
    `,
  }),
}
