import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuConfigProvider from './LuConfigProvider.vue'
import LuButton from '../button/LuButton.vue'
import LuFormItem from '../form-item/LuFormItem.vue'
import LuInput from '../input/LuInput.vue'

const meta: Meta<typeof LuConfigProvider> = {
  title: '基础/LuConfigProvider',
  component: LuConfigProvider,
  tags: ['autodocs'],
  argTypes: {
    theme: { control: 'select', options: ['inherit', 'light', 'dark'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    primaryColor: { control: 'color' },
    radius: { control: 'text' },
  },
  args: {
    theme: 'dark',
    size: 'md',
    primaryColor: '#109966',
    radius: '8px',
    surface: true,
  },
}

export default meta
type Story = StoryObj<typeof LuConfigProvider>

export const ScopedOverride: Story = {
  render: (args) => ({
    components: { LuConfigProvider, LuButton, LuFormItem, LuInput },
    setup: () => ({ args }),
    template: `
      <LuConfigProvider v-bind="args" style="padding:20px;border-radius:10px;max-width:440px;">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <LuFormItem label="局部作用域输入框">
            <LuInput placeholder="继承 ConfigProvider 的主题与圆角" />
          </LuFormItem>
          <div style="display:flex;gap:8px;">
            <LuButton variant="primary">继承主色</LuButton>
            <LuButton variant="primary" style="--ui-blue:#d97706;--ui-radius:999px;">子组件单独覆盖</LuButton>
          </div>
        </div>
      </LuConfigProvider>
    `,
  }),
}
