import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuContainer from './LuContainer.vue'

const meta: Meta<typeof LuContainer> = {
  title: '布局/LuContainer',
  component: LuContainer,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    as: { control: 'select', options: ['div', 'section', 'main', 'article'] },
  },
  args: {
    size: 'md',
    padding: 'md',
    as: 'div',
  },
}

export default meta
type Story = StoryObj<typeof LuContainer>

export const Default: Story = {
  render: (args) => ({
    components: { LuContainer },
    setup: () => ({ args }),
    template: `
      <div style="background:var(--ui-light,#f7f9fa);padding:16px 0;">
        <LuContainer v-bind="args">
          <div style="padding:18px;border:1px dashed var(--ui-border,#d0d0d5);border-radius:6px;background:var(--ui-white,#fff);text-align:center;">
            版心容器内容区域（size={{ args.size }}, padding={{ args.padding }}, as={{ args.as }}）
          </div>
        </LuContainer>
      </div>
    `,
  }),
}
