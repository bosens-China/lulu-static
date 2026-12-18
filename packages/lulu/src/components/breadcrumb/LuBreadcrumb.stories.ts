import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuBreadcrumb from './LuBreadcrumb.vue'

const meta: Meta<typeof LuBreadcrumb> = {
  title: '布局/LuBreadcrumb',
  component: LuBreadcrumb,
  tags: ['autodocs'],
  args: {
    separator: '/',
    items: [
      { label: '概览', href: '#home' },
      { label: '组件总览', href: '#components' },
      { label: 'LuBreadcrumb' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuBreadcrumb>

export const Default: Story = {}

export const ChevronSeparator: Story = {
  args: {
    separator: '›',
    items: [
      { label: '工作区', href: '#ws' },
      { label: '设计系统', href: '#ds' },
      { label: '主题变量' },
    ],
  },
}
