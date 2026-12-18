import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuLoading from './LuLoading.vue'

const meta: Meta<typeof LuLoading> = {
  title: '基础/LuLoading',
  component: LuLoading,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    overlay: { control: 'boolean' },
    primary: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    size: 'md',
    overlay: false,
    primary: true,
    label: '正在加载数据…',
  },
}

export default meta
type Story = StoryObj<typeof LuLoading>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => ({
    components: { LuLoading },
    template: `
      <div style="display:flex;align-items:center;gap:24px;">
        <LuLoading size="sm" label="小号" />
        <LuLoading size="md" label="中号" />
        <LuLoading size="lg" label="大号" />
      </div>
    `,
  }),
}
