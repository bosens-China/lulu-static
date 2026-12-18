import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuPagination from './LuPagination.vue'

const meta: Meta<typeof LuPagination> = {
  title: '数据/LuPagination',
  component: LuPagination,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    total: { control: { type: 'number', min: 10, max: 500, step: 10 } },
    pageSize: { control: { type: 'number', min: 5, max: 50, step: 5 } },
    currentPage: { control: { type: 'number', min: 1, max: 20, step: 1 } },
    siblingCount: { control: { type: 'number', min: 0, max: 3, step: 1 } },
  },
  args: {
    size: 'md',
    total: 128,
    pageSize: 10,
    currentPage: 3,
    siblingCount: 1,
  },
}

export default meta
type Story = StoryObj<typeof LuPagination>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => ({
    components: { LuPagination },
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <LuPagination size="sm" :total="80" :page-size="10" :current-page="2" />
        <LuPagination size="md" :total="80" :page-size="10" :current-page="2" />
        <LuPagination size="lg" :total="80" :page-size="10" :current-page="2" />
      </div>
    `,
  }),
}
