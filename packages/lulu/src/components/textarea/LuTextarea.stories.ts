import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuTextarea from './LuTextarea.vue'

const meta: Meta<typeof LuTextarea> = {
  title: '表单/LuTextarea',
  component: LuTextarea,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  args: {
    label: '变更说明',
    name: 'changelog',
    size: 'md',
    rows: 4,
    placeholder: '请输入本次版本发布的核心改动…',
    hint: '最多支持 300 字',
    maxlength: 300,
  },
}

export default meta
type Story = StoryObj<typeof LuTextarea>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => ({
    components: { LuTextarea },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;max-width:460px;">
        <LuTextarea size="sm" label="紧凑 (sm)" name="t1" :rows="2" placeholder="紧凑文本域..." />
        <LuTextarea size="md" label="默认 (md)" name="t2" :rows="3" placeholder="默认文本域..." />
        <LuTextarea size="lg" label="大号 (lg)" name="t3" :rows="3" placeholder="大号文本域..." />
      </div>
    `,
  }),
}
