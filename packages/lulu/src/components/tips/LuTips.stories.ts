import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuTips from './LuTips.vue'
import LuButton from '../button/LuButton.vue'

const meta: Meta<typeof LuTips> = {
  title: '反馈/LuTips',
  component: LuTips,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    content: { control: 'text' },
    focusable: { control: 'boolean' },
  },
  args: {
    content: '纯 CSS 驱动的无 JS 气泡提示',
    placement: 'top',
    focusable: false,
  },
}

export default meta
type Story = StoryObj<typeof LuTips>

export const Default: Story = {
  render: (args) => ({
    components: { LuTips, LuButton },
    setup: () => ({ args }),
    template: `
      <div style="padding:40px 24px;display:flex;gap:16px;flex-wrap:wrap;">
        <LuTips v-bind="args">
          <LuButton>悬停或聚焦查看</LuButton>
        </LuTips>
        <LuTips content="底部提示说明" placement="bottom">
          <LuButton variant="ghost">底部气泡</LuButton>
        </LuTips>
      </div>
    `,
  }),
}
