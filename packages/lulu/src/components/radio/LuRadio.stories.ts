import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuRadio from './LuRadio.vue'

const meta: Meta<typeof LuRadio> = {
  title: '表单/LuRadio',
  component: LuRadio,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    name: 'theme',
    value: 'light',
    label: '浅色主题',
    size: 'md',
    checked: true,
    disabled: false,
  },
}

export default meta
type Story = StoryObj<typeof LuRadio>

export const Default: Story = {}

export const RadioGroup: Story = {
  render: () => ({
    components: { LuRadio },
    template: `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;gap:18px;">
          <LuRadio name="env" value="prod" label="生产环境" :checked="true" />
          <LuRadio name="env" value="staging" label="预发环境" />
          <LuRadio name="env" value="dev" label="开发环境（禁用）" :disabled="true" />
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:18px;">
          <LuRadio name="rsize" size="sm" value="sm" label="紧凑 (sm)" />
          <LuRadio name="rsize" size="md" value="md" label="默认 (md)" :checked="true" />
          <LuRadio name="rsize" size="lg" value="lg" label="大号 (lg)" />
        </div>
      </div>
    `,
  }),
}
