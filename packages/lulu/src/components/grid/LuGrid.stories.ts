import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuGrid from './LuGrid.vue'

const meta: Meta<typeof LuGrid> = {
  title: '布局/LuGrid',
  component: LuGrid,
  tags: ['autodocs'],
  argTypes: {
    cols: { control: 'select', options: [1, 2, 3, 4, 5, 6] },
    gap: { control: 'select', options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'] },
    align: { control: 'select', options: ['stretch', 'start', 'center', 'end'] },
  },
  args: {
    cols: 3,
    gap: 'md',
    align: 'stretch',
    minWidth: '',
  },
}

export default meta
type Story = StoryObj<typeof LuGrid>

export const Default: Story = {
  render: (args) => ({
    components: { LuGrid },
    setup: () => ({ args }),
    template: `
      <LuGrid v-bind="args">
        <div v-for="n in 6" :key="n" style="padding:18px;border:1px solid var(--ui-border,#d0d0d5);border-radius:6px;background:var(--ui-light,#f7f9fa);text-align:center;">
          网格项 {{ n }}
        </div>
      </LuGrid>
    `,
  }),
}
