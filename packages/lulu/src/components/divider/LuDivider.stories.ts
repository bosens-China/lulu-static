import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuDivider from './LuDivider.vue'

const meta: Meta<typeof LuDivider> = {
  title: '布局/LuDivider',
  component: LuDivider,
  tags: ['autodocs'],
  args: {
    orientation: 'horizontal',
    variant: 'solid',
    align: 'center',
    label: '基础配置',
    spacing: 'md',
  },
}

export default meta
type Story = StoryObj<typeof LuDivider>

export const Default: Story = {}

export const DashedLeft: Story = {
  args: {
    variant: 'dashed',
    align: 'left',
    label: '高级选项',
  },
}
