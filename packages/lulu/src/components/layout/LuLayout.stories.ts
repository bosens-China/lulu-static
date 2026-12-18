import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuLayout from './LuLayout.vue'

const meta: Meta<typeof LuLayout> = {
  title: '布局/LuLayout',
  component: LuLayout,
  tags: ['autodocs'],
  argTypes: {
    siderPosition: { control: 'select', options: ['left', 'right'] },
    bordered: { control: 'boolean' },
    stickyHeader: { control: 'boolean' },
    stickySider: { control: 'boolean' },
  },
  args: {
    siderWidth: '200px',
    siderPosition: 'left',
    stickyHeader: false,
    stickySider: false,
    bordered: true,
  },
}

export default meta
type Story = StoryObj<typeof LuLayout>

export const AppShell: Story = {
  render: (args) => ({
    components: { LuLayout },
    setup: () => ({ args }),
    template: `
      <div style="border:1px solid var(--ui-border,#d0d0d5);border-radius:8px;overflow:hidden;">
        <LuLayout v-bind="args">
          <template #header>
            <div style="padding:12px 18px;font-weight:600;">顶部导航栏（Header）</div>
          </template>
          <template #sider>
            <div style="padding:14px;font-size:13px;">侧边菜单区（Sider）</div>
          </template>
          <div style="padding:20px;min-height:140px;">主内容区域（Default Slot）</div>
          <template #footer>
            <div style="padding:10px 18px;font-size:12.5px;color:var(--ui-gray,#767f90);">底部信息栏（Footer）</div>
          </template>
        </LuLayout>
      </div>
    `,
  }),
}
