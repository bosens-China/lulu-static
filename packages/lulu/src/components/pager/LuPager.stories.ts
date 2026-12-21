import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuPager from './LuPager.vue'

const meta: Meta<typeof LuPager> = {
  title: '导航/LuPager',
  component: LuPager,
  tags: ['autodocs'],
  argTypes: {
    prerender: { control: 'boolean' },
    prevLabel: { control: 'text' },
    nextLabel: { control: 'text' },
  },
  args: {
    prev: { title: '快速开始', href: '#prev', description: '安装与首个静态页面' },
    next: { title: '主题与令牌', href: '#next', description: '亮暗双主题自由切换' },
    prevLabel: '上一篇',
    nextLabel: '下一篇',
    prerender: true,
  },
}

export default meta
type Story = StoryObj<typeof LuPager>

export const Default: Story = {
  render: (args) => ({
    components: { LuPager },
    setup: () => ({ args }),
    template: `<LuPager v-bind="args" />`,
  }),
}
