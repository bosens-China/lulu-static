import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuSegmented from './LuSegmented.vue'

const meta: Meta<typeof LuSegmented> = {
  title: '表单/LuSegmented',
  component: LuSegmented,
  tags: ['autodocs'],
  args: {
    defaultValue: 'week',
    size: 'md',
    options: [
      { value: 'day', label: '日视图' },
      { value: 'week', label: '周视图' },
      { value: 'month', label: '月视图' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuSegmented>

export const Default: Story = {}

export const WithIcons: Story = {
  args: {
    defaultValue: 'grid',
    options: [
      { value: 'grid', label: '网格', icon: 'layout-grid' },
      { value: 'list', label: '列表', icon: 'list' },
    ],
  },
}
