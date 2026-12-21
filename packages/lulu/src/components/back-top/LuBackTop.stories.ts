import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuBackTop from './LuBackTop.vue'

const meta: Meta<typeof LuBackTop> = {
  title: '导航/LuBackTop',
  component: LuBackTop,
  tags: ['autodocs'],
  argTypes: {
    visibilityHeight: { control: 'number' },
    right: { control: 'number' },
    bottom: { control: 'number' },
    label: { control: 'text' },
    showText: { control: 'boolean' },
  },
  args: {
    visibilityHeight: 0,
    right: 24,
    bottom: 24,
    label: '返回顶部',
    showText: false,
  },
  render: (args) => ({
    components: { LuBackTop },
    setup: () => ({ args }),
    template: `
      <div style="min-height: 140px; padding: 16px; font-size: 14px; color: var(--ui-dark, #4c5161);">
        提示：在 Storybook 中可将 visibilityHeight 设为 0 直接预览悬浮按钮。
        <LuBackTop v-bind="args" />
      </div>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof LuBackTop>

export const Default: Story = {}

export const WithText: Story = {
  args: {
    showText: true,
    label: '回到顶部',
  },
}
