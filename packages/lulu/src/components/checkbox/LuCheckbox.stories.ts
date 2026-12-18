import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCheckbox from './LuCheckbox.vue'

const meta: Meta<typeof LuCheckbox> = {
  title: '表单/LuCheckbox',
  component: LuCheckbox,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    name: 'agree',
    label: '我已阅读并同意零运行时发布规范',
    size: 'md',
    checked: true,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof LuCheckbox>

export const Default: Story = {}

export const StatesAndSizes: Story = {
  render: () => ({
    components: { LuCheckbox },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;gap:18px;">
          <LuCheckbox name="c1" label="未勾选" />
          <LuCheckbox name="c2" label="已勾选" :checked="true" />
          <LuCheckbox name="c3" label="禁用未选" :disabled="true" />
          <LuCheckbox name="c4" label="禁用已选" :checked="true" :disabled="true" />
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:18px;">
          <LuCheckbox name="cs1" size="sm" label="紧凑 (sm)" :checked="true" />
          <LuCheckbox name="cs2" size="md" label="默认 (md)" :checked="true" />
          <LuCheckbox name="cs3" size="lg" label="大号 (lg)" :checked="true" />
        </div>
      </div>
    `,
  }),
}
