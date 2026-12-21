import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuTab from './LuTab.vue'

const meta: Meta<typeof LuTab> = {
  title: '导航/LuTab',
  component: LuTab,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['line', 'card', 'pill'] },
    defaultActive: { control: 'text' },
  },
  args: {
    variant: 'line',
    defaultActive: 'overview',
    items: [
      { key: 'overview', label: '能力概览' },
      { key: 'theme', label: '双主题体系' },
      { key: 'bundle', label: '按需体积' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuTab>

export const Default: Story = {
  render: (args) => ({
    components: { LuTab },
    setup: () => ({ args }),
    template: `
      <LuTab v-bind="args">
        <template #panel1>
          <p style="margin:0;line-height:1.65;">新版 LuTab 通过 items 数组驱动任意选项卡，不再需要 tab1Label..tab4Label 冗余属性。</p>
        </template>
        <template #panel2>
          <p style="margin:0;line-height:1.65;">基于 --ui-* 令牌体系，支持浅色 / 深色与自定义主色即时切换。</p>
        </template>
        <template #panel3>
          <p style="margin:0;line-height:1.65;">单组件独立导入，纯静态组件输出严格 0 B JS。</p>
        </template>
      </LuTab>
    `,
  }),
}
