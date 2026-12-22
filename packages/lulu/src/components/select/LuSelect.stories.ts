import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuSelect from './LuSelect.vue'

const meta: Meta<typeof LuSelect> = {
  title: '表单/LuSelect',
  component: LuSelect,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  args: {
    ariaLabel: '部署区域',
    name: 'region',
    size: 'md',
    placeholder: '请选择目标区域',
    value: 'shanghai',
    options: [
      { value: 'shanghai', label: '华东 · 上海' },
      { value: 'beijing', label: '华北 · 北京' },
      { value: 'shenzhen', label: '华南 · 深圳' },
      { value: 'singapore', label: '亚太 · 新加坡（维护中）', disabled: true },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuSelect>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => ({
    components: { LuSelect },
    setup: () => ({ options: args.options }),
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;max-width:420px;">
        <LuSelect size="sm" aria-label="紧凑 (sm)" name="r1" :options="options" value="shanghai" />
        <LuSelect size="md" aria-label="默认 (md)" name="r2" :options="options" value="beijing" />
        <LuSelect size="lg" aria-label="大号 (lg)" name="r3" :options="options" value="shenzhen" />
      </div>
    `,
  }),
}
