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
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
  args: {
    title: '静态构建配置',
    subtitle: '零运行时多页编译策略',
    hoverable: true,
    padding: 'md',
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
