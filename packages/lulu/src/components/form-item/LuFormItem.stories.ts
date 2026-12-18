import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuFormItem from './LuFormItem.vue'
import LuForm from '../form/LuForm.vue'
import LuInput from '../input/LuInput.vue'
import LuSelect from '../select/LuSelect.vue'

const meta: Meta<typeof LuFormItem> = {
  title: '表单/LuFormItem',
  component: LuFormItem,
  tags: ['autodocs'],
  argTypes: {
    layout: { control: 'select', options: ['vertical', 'horizontal'] },
    required: { control: 'boolean' },
  },
  args: {
    label: '应用名称',
    required: true,
    hint: '仅支持小写字母、数字与短横线',
    layout: 'vertical',
  },
}

export default meta
type Story = StoryObj<typeof LuFormItem>

export const Default: Story = {
  render: (args) => ({
    components: { LuFormItem, LuInput },
    setup: () => ({ args }),
    template: `
      <div style="max-width:440px;">
        <LuFormItem v-bind="args">
          <LuInput name="app" placeholder="例如：lulu-docs" />
        </LuFormItem>
      </div>
    `,
  }),
}

export const WithFormComposition: Story = {
  render: () => ({
    components: { LuForm, LuFormItem, LuInput, LuSelect },
    setup: () => ({
      regions: [
        { value: 'shanghai', label: '华东 · 上海' },
        { value: 'beijing', label: '华北 · 北京' },
      ],
    }),
    template: `
      <div style="max-width:480px;">
        <LuForm submit-text="保存配置">
          <LuFormItem label="应用标识" :required="true" hint="LuInput 原子用法无需再传 label">
            <LuInput name="slug" lu-type="slug" :required="true" placeholder="lulu-docs" />
          </LuFormItem>
          <LuFormItem label="部署区域" :required="true">
            <LuSelect name="region" :options="regions" value="shanghai" :required="true" />
          </LuFormItem>
        </LuForm>
      </div>
    `,
  }),
}
