import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCard from './LuCard.vue'
import LuButton from '../button/LuButton.vue'
import LuTag from '../tag/LuTag.vue'

const meta: Meta<typeof LuCard> = {
  title: '布局/LuCard',
  component: LuCard,
  tags: ['autodocs'],
  argTypes: {
    hoverable: { control: 'boolean' },
    bordered: { control: 'boolean' },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    icon: { control: 'text' },
    badge: { control: 'text' },
    href: { control: 'text' },
  },
  args: {
    title: '静态构建配置',
    subtitle: '零运行时多页编译策略',
    hoverable: true,
    bordered: true,
    padding: 'md',
    icon: 'zap',
    badge: '0 B JS',
    href: '',
  },
}

export default meta
type Story = StoryObj<typeof LuCard>

export const Default: Story = {
  render: (args) => ({
    components: { LuCard, LuButton, LuTag },
    setup: () => ({ args }),
    template: `
      <div style="max-width:420px;">
        <LuCard v-bind="args">
          <template #extra>
            <LuTag variant="success" size="sm">生效中</LuTag>
          </template>
          <p style="margin:0;line-height:1.65;">纯静态组件输出 0 B JS，交互组件按需加载细粒度信号脚本，支持明暗双主题实时切换。</p>
          <template #footer>
            <div style="display:flex;justify-content:flex-end;gap:8px;">
              <LuButton size="sm">重置</LuButton>
              <LuButton size="sm" variant="primary">保存配置</LuButton>
            </div>
          </template>
        </LuCard>
      </div>
    `,
  }),
}

export const CoverAndLink: Story = {
  render: () => ({
    components: { LuCard },
    template: `
      <div style="max-width:360px;">
        <LuCard title="零 VDOM 编译指南" subtitle="整卡链接与封面图示例" icon="book-open" badge="推荐" href="#demo" padding="sm">
          <template #cover>
            <div style="height:120px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(42,128,235,.18),rgba(28,173,112,.14));font-weight:600;">
              Cover Area
            </div>
          </template>
          <p style="margin:0;font-size:13.5px;line-height:1.6;">支持整卡点击跳转，并保持 0 B 运行时脚本。</p>
        </LuCard>
      </div>
    `,
  }),
}
