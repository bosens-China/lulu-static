import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuToc from './LuToc.vue'

const meta: Meta<typeof LuToc> = {
  title: '导航/LuToc',
  component: LuToc,
  tags: ['autodocs'],
  argTypes: {
    sticky: { control: 'boolean' },
    collapsibleOnMobile: { control: 'boolean' },
    syncHash: { control: 'boolean' },
    activeOffset: { control: 'number' },
    minDepth: { control: 'number' },
    maxDepth: { control: 'number' },
  },
  args: {
    title: '本页目录',
    sticky: false,
    collapsibleOnMobile: true,
    syncHash: false,
    activeOffset: 100,
    minDepth: 2,
    maxDepth: 3,
    items: [
      { id: 'overview', title: '概览', level: 2 },
      { id: 'usage', title: '快速上手', level: 2 },
      { id: 'install', title: '安装依赖', level: 3 },
      { id: 'tokens', title: '双主题令牌', level: 2 },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuToc>

export const Default: Story = {
  render: (args) => ({
    components: { LuToc },
    setup: () => ({ args }),
    template: `
      <div style="display:flex;gap:24px;align-items:flex-start;">
        <LuToc v-bind="args" />
        <div style="flex:1;color:var(--ui-gray,#767f90);font-size:13px;line-height:1.6;">
          滚动页面时自动高亮当前章节并保持条目可见，窄屏下切换为原生折叠面板。
        </div>
      </div>
    `,
  }),
}
