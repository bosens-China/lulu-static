import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuTimeline from './LuTimeline.vue'

const meta: Meta<typeof LuTimeline> = {
  title: '内容与文档/LuTimeline',
  component: LuTimeline,
  tags: ['autodocs'],
  argTypes: {
    compact: { control: 'boolean' },
    appearance: { control: 'select', options: ['default', 'plain'] },
    badgeAppearance: { control: 'select', options: [undefined, 'subtle', 'plain'] },
  },
  args: {
    compact: false,
    appearance: 'default',
    items: [
      { time: '2026-12', badge: 'v1.2', title: '发布内容与营销组件套件', description: '全站支持博客、官网与文档场景。', variant: 'primary' },
      { time: '2026-11', badge: 'v1.1', title: '完善双主题与暗黑对比度', description: '通过现代中性灰体系优化阅读舒适度。', variant: 'success' },
      { time: '2026-10', badge: 'v1.0', title: '正式开源 39 个零 VDOM 组件', variant: 'default' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuTimeline>

export const Default: Story = {}

export const Compact: Story = {
  args: {
    compact: true,
  },
}

export const PlainEditorial: Story = {
  args: {
    appearance: 'plain',
  },
}
