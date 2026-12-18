import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCommand from './LuCommand.vue'

const meta: Meta<typeof LuCommand> = {
  title: '交互/LuCommand',
  component: LuCommand,
  tags: ['autodocs'],
  args: {
    triggerLabel: '搜索组件...',
    placeholder: '输入 Button、抽屉或表格...',
    shortcutKey: 'K',
    items: [
      { id: 'lu-button', title: 'LuButton · 按钮', subtitle: '0 B JS 语义按钮与图标按钮', group: '基础', keywords: 'button 按钮' },
      { id: 'lu-drawer', title: 'LuDrawer · 抽屉', subtitle: '原生 dialog Top Layer 侧滑抽屉', group: '交互', keywords: 'drawer 抽屉' },
      { id: 'lu-table', title: 'LuTable · 数据表格', subtitle: '融合分页与加载遮罩的数据表格', group: '数据', keywords: 'table 表格' },
      { id: 'lu-code-block', title: 'LuCodeBlock · 高亮代码块', subtitle: 'Shiki 双主题语法高亮与一键复制', group: '数据', keywords: 'code shiki 代码' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuCommand>

export const Default: Story = {}
