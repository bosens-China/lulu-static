import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuDrawer from './LuDrawer.vue'
import LuButton from '../button/LuButton.vue'

const meta: Meta<typeof LuDrawer> = {
  title: '交互/LuDrawer',
  component: LuDrawer,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['right', 'left'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    triggerVariant: { control: 'select', options: ['default', 'primary', 'ghost', 'text'] },
    triggerSize: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  args: {
    title: '侧边配置抽屉',
    description: '基于原生 <dialog> top-layer 与 CSS 滑入动画实现',
    placement: 'right',
    size: 'md',
    triggerLabel: '打开右侧抽屉',
    triggerIcon: 'panel-right',
    triggerVariant: 'primary',
  },
}

export default meta
type Story = StoryObj<typeof LuDrawer>

export const Default: Story = {
  render: (args) => ({
    components: { LuDrawer, LuButton },
    setup: () => ({ args }),
    template: `
      <LuDrawer v-bind="args">
        <p style="margin:0;line-height:1.65;">支持 ESC 快捷关闭、点击遮罩关闭以及原生无障碍焦点管理，适用于主题定制、移动端导航与详情预览。</p>
        <template #footer>
          <LuButton variant="primary">确认应用</LuButton>
        </template>
      </LuDrawer>
    `,
  }),
}
