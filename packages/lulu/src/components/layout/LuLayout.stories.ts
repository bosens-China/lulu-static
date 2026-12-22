import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuLayout from './LuLayout.vue'
import LuContainer from '../container/LuContainer.vue'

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

export const ContainerSizes: Story = {
  render: () => ({
    components: { LuContainer },
    template: `
      <div style="background:var(--ui-light,#f7f9fa);padding:16px 0;display:flex;flex-direction:column;gap:12px;">
        <LuContainer size="sm" padding="md">
          <div style="padding:12px;border:1px dashed var(--ui-border,#d0d0d5);border-radius:6px;background:var(--ui-white,#fff);text-align:center;">sm (680px)</div>
        </LuContainer>
        <LuContainer size="md" padding="md">
          <div style="padding:12px;border:1px dashed var(--ui-border,#d0d0d5);border-radius:6px;background:var(--ui-white,#fff);text-align:center;">md (960px)</div>
        </LuContainer>
      </div>
    `,
  }),
}
