import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuPopover from './LuPopover.vue'

const meta: Meta<typeof LuPopover> = {
  title: '浮层/LuPopover',
  component: LuPopover,
  tags: ['autodocs'],
  args: {
    title: '原生 Popover 气泡卡片',
    description: '基于浏览器原生 popover="auto" 顶层渲染，点击外部或按 Esc 自动关闭。',
    triggerLabel: '查看详情气泡',
    placement: 'bottom',
  },
}

export default meta
type Story = StoryObj<typeof LuPopover>

export const Default: Story = {}

export const ConfirmMode: Story = {
  args: {
    title: '确认归档此组件？',
    description: '归档后仍可从历史版本中恢复。',
    triggerLabel: '气泡确认',
    confirm: true,
    confirmText: '确认归档',
    confirmVariant: 'danger',
  },
}
