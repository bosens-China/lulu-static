import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCompare, { type LuCompareColumn } from './LuCompare.vue'

interface LuCompareStoryArgs {
  left: LuCompareColumn
  right: LuCompareColumn
}

const meta: Meta<LuCompareStoryArgs> = {
  title: '内容与文档/LuCompare',
  component: LuCompare as Meta<LuCompareStoryArgs>['component'],
  tags: ['autodocs'],
  args: {
    left: {
      title: '推荐做法',
      badge: 'DO',
      tone: 'positive',
      items: ['纯静态组件保持 0 B JS', '样式使用 --ui-* 双色令牌'],
    },
    right: {
      title: '避免做法',
      badge: 'DON’T',
      tone: 'negative',
      items: ['在静态模板调用本地函数', '写死浅色前景/背景色'],
    },
  },
}

export default meta
type Story = StoryObj<LuCompareStoryArgs>

export const Default: Story = {}

export const PositiveAndNeutral: Story = {
  args: {
    right: {
      title: '备选方案',
      badge: 'ALT',
      tone: 'neutral',
      items: ['复杂后台场景继续使用完整 Vue 3', '通过子路径按需引用类型'],
    },
  },
}
