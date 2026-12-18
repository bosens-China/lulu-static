import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuSpace from './LuSpace.vue'
import LuButton from '../button/LuButton.vue'

const meta: Meta<typeof LuSpace> = {
  title: '布局/LuSpace',
  component: LuSpace,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['horizontal', 'vertical'] },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    justify: { control: 'select', options: ['start', 'center', 'end', 'between'] },
  },
  args: {
    direction: 'horizontal',
    size: 'md',
    align: 'center',
    justify: 'start',
  },
}

export default meta
type Story = StoryObj<typeof LuSpace>

export const Default: Story = {
  render: (args) => ({
    components: { LuSpace, LuButton },
    setup: () => ({ args }),
    template: `
      <LuSpace v-bind="args">
        <LuButton variant="primary">主要操作</LuButton>
        <LuButton>次级按钮</LuButton>
        <LuButton variant="ghost">幽灵按钮</LuButton>
      </LuSpace>
    `,
  }),
}
