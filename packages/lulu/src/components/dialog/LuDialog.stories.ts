import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuDialog from './LuDialog.vue'

const meta: Meta<typeof LuDialog> = {
  title: '浮层/LuDialog',
  component: LuDialog,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    confirmVariant: { control: 'select', options: ['primary', 'danger'] },
    triggerVariant: { control: 'select', options: ['default', 'primary', 'danger', 'ghost'] },
  },
  args: {
    title: '确认发布新版本？',
    size: 'md',
    triggerLabel: '打开模态弹窗',
    triggerVariant: 'primary',
    confirmText: '确认发布',
    cancelText: '暂不发布',
    confirmVariant: 'primary',
  },
}

export default meta
type Story = StoryObj<typeof LuDialog>

export const Default: Story = {
  render: (args) => ({
    components: { LuDialog },
    setup: () => ({ args }),
    template: `
      <LuDialog v-bind="args">
        <p style="margin:0;line-height:1.65;">发布后将同步更新所有静态页面产物与 CDN 缓存，请确认所有校验项已通过。</p>
      </LuDialog>
    `,
  }),
}
