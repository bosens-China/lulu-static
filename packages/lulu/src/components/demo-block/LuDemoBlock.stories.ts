import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuDemoBlock from './LuDemoBlock.vue'

const meta: Meta<typeof LuDemoBlock> = {
  title: '内容与文档/LuDemoBlock',
  component: LuDemoBlock,
  tags: ['autodocs'],
  args: {
    title: '基础组件演示',
    description: '支持展开/收起源码、一键复制以及自定义工具栏和源码插槽。',
    badge: '0 B JS',
    lang: 'vue',
    code: '<LuButton variant="primary">确定</LuButton>',
    defaultExpanded: false,
    copyable: true,
  },
  render: (args) => ({
    components: { LuDemoBlock },
    setup() {
      return { args }
    },
    template: `<LuDemoBlock v-bind="args"><div style="font-size: 14px;">这里是演示舞台内容（#default 插槽）</div></LuDemoBlock>`,
  }),
}

export default meta
type Story = StoryObj<typeof LuDemoBlock>

export const Default: Story = {}

export const Expanded: Story = {
  args: {
    defaultExpanded: true,
  },
}
