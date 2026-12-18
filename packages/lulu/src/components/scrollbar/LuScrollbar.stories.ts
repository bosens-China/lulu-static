import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuScrollbar from './LuScrollbar.vue'

const meta: Meta<typeof LuScrollbar> = {
  title: '布局/LuScrollbar',
  component: LuScrollbar,
  tags: ['autodocs'],
  argTypes: {
    axis: { control: 'select', options: ['y', 'x', 'both'] },
    size: { control: 'select', options: ['thin', 'md'] },
    always: { control: 'boolean' },
    tag: { control: 'select', options: ['div', 'nav', 'section', 'aside'] },
  },
  args: {
    height: '200px',
    axis: 'y',
    size: 'thin',
    always: true,
    tag: 'div',
  },
}

export default meta
type Story = StoryObj<typeof LuScrollbar>

export const Default: Story = {
  render: (args) => ({
    components: { LuScrollbar },
    setup: () => ({
      args,
      items: Array.from({ length: 12 }, (_, idx) => `滚动条目 #${idx + 1}`),
    }),
    template: `
      <div style="max-width:360px;border:1px solid var(--ui-border,#d0d0d5);border-radius:6px;padding:6px;">
        <LuScrollbar v-bind="args">
          <div
            v-for="item in items"
            :key="item"
            style="padding:8px 12px;border-bottom:1px solid var(--ui-light-border,#ededef);font-size:13.5px;"
          >
            {{ item }}
          </div>
        </LuScrollbar>
      </div>
    `,
  }),
}
