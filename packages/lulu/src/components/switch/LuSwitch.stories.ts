import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuSwitch from './LuSwitch.vue'

const meta: Meta<typeof LuSwitch> = {
  title: '表单/LuSwitch',
  component: LuSwitch,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showStatus: { control: 'boolean' },
  },
  args: {
    label: '开启暗色模式自动同步',
    size: 'md',
    checked: true,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof LuSwitch>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => ({
    components: { LuSwitch },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <LuSwitch size="sm" label="紧凑开关 (sm)" :checked="true" :show-status="true" />
        <LuSwitch size="md" label="默认开关 (md)" :checked="true" :show-status="true" />
        <LuSwitch size="lg" label="大号开关 (lg)" :checked="true" :show-status="true" />
      </div>
    `,
  }),
}
