import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuButton from './LuButton.vue'

const meta: Meta<typeof LuButton> = {
  title: '基础/LuButton',
  component: LuButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger', 'ghost', 'text'],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    icon: { control: 'text' },
    iconOnly: { control: 'boolean' },
    circle: { control: 'boolean' },
    block: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof LuButton>

export const Default: Story = {
  render: (args) => ({
    components: { LuButton },
    setup: () => ({ args }),
    template: '<LuButton v-bind="args">立即提交</LuButton>',
  }),
}

export const AllVariants: Story = {
  render: () => ({
    components: { LuButton },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <LuButton>默认按钮</LuButton>
        <LuButton variant="primary">主要按钮</LuButton>
        <LuButton variant="success">成功按钮</LuButton>
        <LuButton variant="warning">警告按钮</LuButton>
        <LuButton variant="danger">危险按钮</LuButton>
        <LuButton variant="ghost">幽灵按钮</LuButton>
        <LuButton variant="text">文字按钮</LuButton>
      </div>
    `,
  }),
}

export const IconsAndStates: Story = {
  render: () => ({
    components: { LuButton },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <LuButton variant="primary" icon="check">保存配置</LuButton>
        <LuButton icon="copy">复制代码</LuButton>
        <LuButton variant="ghost" icon="sun" :icon-only="true" aria-label="切换浅色" />
        <LuButton variant="ghost" icon="palette" :icon-only="true" :circle="true" aria-label="主题定制" />
        <LuButton variant="primary" :loading="true">提交中</LuButton>
        <LuButton :disabled="true">禁用按钮</LuButton>
      </div>
    `,
  }),
}
