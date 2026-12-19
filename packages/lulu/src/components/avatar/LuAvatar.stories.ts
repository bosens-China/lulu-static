import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuAvatar from './LuAvatar.vue'

const meta: Meta<typeof LuAvatar> = {
  title: '基础/LuAvatar',
  component: LuAvatar,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    shape: { control: 'select', options: ['circle', 'square'] },
    variant: { control: 'select', options: ['default', 'primary', 'success', 'warning', 'danger'] },
    status: { control: 'select', options: ['online', 'busy', 'away', 'offline'] },
  },
  args: {
    name: '林清岚',
    size: 'md',
    shape: 'circle',
    variant: 'primary',
    status: 'online',
  },
}

export default meta
type Story = StoryObj<typeof LuAvatar>

export const Default: Story = {}

export const SquareInitials: Story = {
  args: {
    name: 'Alice Chen',
    shape: 'square',
    variant: 'success',
    size: 'lg',
  },
}
