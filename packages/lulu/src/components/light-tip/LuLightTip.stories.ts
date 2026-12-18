import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuLightTip from './LuLightTip.vue'
import LuButton from '../button/LuButton.vue'

const meta: Meta<typeof LuLightTip> = {
  title: '反馈/LuLightTip',
  component: LuLightTip,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'success', 'danger', 'loading'] },
    duration: { control: { type: 'number', min: 1000, max: 6000, step: 500 } },
  },
  args: {
    message: '配置已成功保存至本地',
    variant: 'success',
    triggerLabel: '触发成功轻提示',
    duration: 2400,
  },
}

export default meta
type Story = StoryObj<typeof LuLightTip>

export const Default: Story = {}

export const CustomTrigger: Story = {
  render: () => ({
    components: { LuLightTip, LuButton },
    template: `
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <LuLightTip message="已复制到剪贴板" variant="success">
          <template #trigger>
            <LuButton variant="primary" icon="copy">自定义触发器</LuButton>
          </template>
        </LuLightTip>
        <LuLightTip message="网络连接超时，请重试" variant="danger" trigger-label="触发错误提示" />
      </div>
    `,
  }),
}
