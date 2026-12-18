import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuKbd from './LuKbd.vue'

const meta: Meta<typeof LuKbd> = {
  title: '基础/LuKbd',
  component: LuKbd,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md'] },
  },
  args: {
    size: 'md',
  },
}

export default meta
type Story = StoryObj<typeof LuKbd>

export const Default: Story = {
  render: (args) => ({
    components: { LuKbd },
    setup: () => ({ args }),
    template: `
      <div style="display:flex;gap:8px;align-items:center;">
        <LuKbd v-bind="args">⌘</LuKbd>
        <LuKbd v-bind="args">K</LuKbd>
        <LuKbd v-bind="args">Esc</LuKbd>
      </div>
    `,
  }),
}
