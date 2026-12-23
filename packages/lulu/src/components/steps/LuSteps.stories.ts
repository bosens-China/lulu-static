import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuSteps from './LuSteps.vue'

const sampleItems = [
  { title: '安装依赖', description: '引入 vite-plugin-vue-static 与组件库包。', badge: '第 1 步' },
  { title: '导入令牌', description: '在根布局加载 tokens.css 获得亮暗双主题。', badge: '当前' },
  { title: '构建发布', description: '输出零 VDOM 的静态 HTML 与 CSS 产物。' },
]

const meta: Meta<typeof LuSteps> = {
  title: '内容与文档/LuSteps',
  component: LuSteps,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['vertical', 'horizontal'] },
    variant: { control: 'select', options: ['default', 'plain'] },
    badgeAppearance: { control: 'select', options: [undefined, 'subtle', 'plain'] },
    current: { control: 'number' },
    numbered: { control: 'boolean' },
  },
  args: {
    items: sampleItems,
    direction: 'vertical',
    variant: 'default',
    current: 1,
    numbered: true,
  },
}

export default meta
type Story = StoryObj<typeof LuSteps>

export const Default: Story = {}

export const Horizontal: Story = {
  args: {
    direction: 'horizontal',
    current: 1,
  },
}

export const BulletStyle: Story = {
  args: {
    direction: 'horizontal',
    numbered: false,
    current: 2,
  },
}

export const PlainEditorial: Story = {
  args: {
    variant: 'plain',
    current: 1,
  },
}
