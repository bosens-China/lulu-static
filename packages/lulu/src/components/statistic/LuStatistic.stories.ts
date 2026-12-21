import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuStatistic from './LuStatistic.vue'

const meta: Meta<typeof LuStatistic> = {
  title: '数据与营销/LuStatistic',
  component: LuStatistic,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'success', 'warning', 'danger'] },
    trend: { control: 'select', options: ['up', 'down', 'neutral'] },
    align: { control: 'select', options: ['left', 'center'] },
    bordered: { control: 'boolean' },
  },
  args: {
    label: '全站静态页数量',
    value: '54',
    suffix: '页',
    trend: 'up',
    trendText: '+12%',
    description: '较上版本',
    variant: 'primary',
    bordered: true,
    align: 'left',
  },
}

export default meta
type Story = StoryObj<typeof LuStatistic>

export const Default: Story = {}

export const CenteredBorderless: Story = {
  args: {
    label: '核心运行时体积',
    prefix: '~',
    value: '0',
    suffix: 'KB',
    variant: 'success',
    align: 'center',
    bordered: false,
    trend: 'down',
    trendText: '-100%',
  },
}
