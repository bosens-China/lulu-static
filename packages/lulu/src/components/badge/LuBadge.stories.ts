import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuBadge from './LuBadge.vue'

const meta: Meta<typeof LuBadge> = {
  title: '基础/LuBadge',
  component: LuBadge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['danger', 'primary', 'success', 'warning', 'default'] },
  },
  args: {
    count: 8,
    max: 99,
    variant: 'danger',
    dot: false,
  },
}

export default meta
type Story = StoryObj<typeof LuBadge>

export const Default: Story = {}

export const Overflow: Story = {
  args: {
    count: 128,
    max: 99,
  },
}
