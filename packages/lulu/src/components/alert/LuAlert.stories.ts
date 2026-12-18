import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuAlert from './LuAlert.vue'

const meta: Meta<typeof LuAlert> = {
  title: '反馈/LuAlert',
  component: LuAlert,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['info', 'success', 'warning', 'danger'] },
    showIcon: { control: 'boolean' },
  },
  args: {
    variant: 'info',
    title: '静态构建提示',
    description: '当前页面未包含响应式状态，已自动优化为纯静态 HTML + CSS 产物。',
    showIcon: true,
  },
}

export default meta
type Story = StoryObj<typeof LuAlert>

export const Default: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { LuAlert },
    template: `
      <div style="display:flex;flex-direction:column;gap:12px;max-width:560px;">
        <LuAlert variant="info" title="信息提示" description="支持通过 useTheme() 在运行时动态更新双主题变量。" />
        <LuAlert variant="success" title="发布成功" description="全部组件已通过类型检查与按需产物体积校验。" />
        <LuAlert variant="warning" title="变体规范" description="全站反馈与状态组件已统一采用 variant 语义命名。" />
        <LuAlert variant="danger" title="校验失败" description="请核对密码确认项及必填字段后重新提交。" />
      </div>
    `,
  }),
}
