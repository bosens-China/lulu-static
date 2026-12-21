import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuMarquee from './LuMarquee.vue'

const meta: Meta<typeof LuMarquee> = {
  title: '数据与营销/LuMarquee',
  component: LuMarquee,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['left', 'right'] },
    speed: { control: 'number' },
    pauseOnHover: { control: 'boolean' },
    fadeEdges: { control: 'boolean' },
    gap: { control: 'number' },
  },
  args: {
    speed: 24,
    direction: 'left',
    pauseOnHover: true,
    fadeEdges: true,
    gap: 16,
    items: [
      { label: 'Vue 3.5 SFC', badge: 'Core', icon: 'code' },
      { label: '0 B JS', badge: 'SSG', icon: 'zap' },
      { label: 'Vite 8', badge: 'Build', icon: 'package' },
      { label: '双主题令牌', badge: 'CSS', icon: 'palette' },
      { label: 'Top Layer', badge: 'Web', icon: 'layers' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuMarquee>

export const Default: Story = {}

export const ReverseDirection: Story = {
  args: {
    direction: 'right',
    speed: 20,
  },
}
