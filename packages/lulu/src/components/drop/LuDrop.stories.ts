import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuDrop from './LuDrop.vue'

const meta: Meta<typeof LuDrop> = {
  title: '浮层/LuDrop',
  component: LuDrop,
  tags: ['autodocs'],
  argTypes: {
    align: { control: 'select', options: ['left', 'right'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  args: {
    triggerLabel: '快捷操作',
    align: 'left',
    size: 'md',
    items: [
      { value: 'preview', label: '打开实时预览' },
      { value: 'copy', label: '复制组件导入路径' },
      { value: 'audit', label: '查看按需体积报告', hint: '0.3.0' },
      { value: 'archive', label: '归档旧版本', disabled: true },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuDrop>

export const Default: Story = {}
