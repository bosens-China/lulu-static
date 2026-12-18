import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuRange from './LuRange.vue'

const meta: Meta<typeof LuRange> = {
  title: '表单/LuRange',
  component: LuRange,
  tags: ['autodocs'],
  argTypes: {
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    value: { control: 'number' },
  },
  args: {
    label: '组件圆角 (--ui-radius)',
    min: 0,
    max: 16,
    step: 1,
    value: 4,
    unit: 'px',
  },
}

export default meta
type Story = StoryObj<typeof LuRange>

export const Default: Story = {}
