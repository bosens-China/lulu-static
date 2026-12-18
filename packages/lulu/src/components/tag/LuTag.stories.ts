import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuTag from './LuTag.vue'

const meta: Meta<typeof LuTag> = {
  title: '基础/LuTag',
  component: LuTag,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'success', 'warning', 'danger'] },
    appearance: { control: 'select', options: ['subtle', 'outline', 'solid'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
  args: {
    variant: 'primary',
    appearance: 'subtle',
    size: 'md',
  },
}

export default meta
type Story = StoryObj<typeof LuTag>

export const Default: Story = {
  render: (args) => ({
    components: { LuTag },
    setup: () => ({ args }),
    template: '<LuTag v-bind="args">运行中</LuTag>',
  }),
}

export const AllVariants: Story = {
  render: () => ({
    components: { LuTag },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <LuTag>默认标签</LuTag>
        <LuTag variant="primary" icon="zap">主要状态</LuTag>
        <LuTag variant="success" icon="check-circle">已发布</LuTag>
        <LuTag variant="warning" appearance="outline">构建中</LuTag>
        <LuTag variant="danger" appearance="solid">告警</LuTag>
        <LuTag variant="primary" size="sm">小号标签</LuTag>
      </div>
    `,
  }),
}
