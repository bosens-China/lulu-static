import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCollapse from './LuCollapse.vue'

const meta: Meta<typeof LuCollapse> = {
  title: '布局/LuCollapse',
  component: LuCollapse,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'card', 'ghost'] },
    open: { control: 'boolean' },
  },
  args: {
    title: '为什么使用原生 <details> 实现折叠面板？',
    subtitle: '0 B JS',
    open: true,
    variant: 'default',
  },
}

export default meta
type Story = StoryObj<typeof LuCollapse>

export const Default: Story = {
  render: (args) => ({
    components: { LuCollapse },
    setup: () => ({ args }),
    template: `
      <div style="max-width:560px;">
        <LuCollapse v-bind="args">
          <p style="margin:0;line-height:1.65;">基于浏览器原生 &lt;details&gt; 与 &lt;summary&gt; 元素构建，天然支持键盘 Enter/Space 切换、屏幕阅读器语义及零 JavaScript 运行时展开。</p>
        </LuCollapse>
      </div>
    `,
  }),
}

export const AccordionGroup: Story = {
  render: () => ({
    components: { LuCollapse },
    template: `
      <div style="display:flex;flex-direction:column;gap:10px;max-width:560px;">
        <LuCollapse variant="card" title="1. 支持哪些主题变量？" :open="true">
          <p style="margin:0;">支持 --ui-blue、--ui-radius、--ui-component-height 与明暗双主题自动切换。</p>
        </LuCollapse>
        <LuCollapse variant="card" title="2. 是否需要引入 Tailwind CSS？">
          <p style="margin:0;">不需要，全部 39 个组件使用原生现代 CSS 与 CSS 变量构建，独立引入无依赖冲突。</p>
        </LuCollapse>
      </div>
    `,
  }),
}
