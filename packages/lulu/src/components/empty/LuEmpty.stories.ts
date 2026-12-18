import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuEmpty from './LuEmpty.vue'
import LuButton from '../button/LuButton.vue'

const meta: Meta<typeof LuEmpty> = {
  title: '反馈/LuEmpty',
  component: LuEmpty,
  tags: ['autodocs'],
  args: {
    icon: 'search',
    title: '未找到匹配的组件',
    description: '尝试更换关键词或清除当前筛选条件。',
    compact: false,
  },
}

export default meta
type Story = StoryObj<typeof LuEmpty>

export const Default: Story = {
  render: (args) => ({
    components: { LuEmpty, LuButton },
    setup: () => ({ args }),
    template: `
      <LuEmpty v-bind="args">
        <template #action>
          <LuButton size="sm" variant="primary">查看全部组件</LuButton>
        </template>
      </LuEmpty>
    `,
  }),
}
