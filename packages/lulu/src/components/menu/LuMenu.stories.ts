import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuMenu from './LuMenu.vue'

const meta: Meta<typeof LuMenu> = {
  title: '导航/LuMenu',
  component: LuMenu,
  tags: ['autodocs'],
  argTypes: {
    mode: { control: 'select', options: ['vertical', 'horizontal'] },
    activeHref: { control: 'text' },
  },
  args: {
    mode: 'vertical',
    activeHref: '#components',
    groups: [
      {
        title: '快速开始',
        items: [
          { label: '指南', href: '#guide', icon: 'book-open' },
          { label: '组件总览', href: '#components', icon: 'layers', badge: '50+' },
          { label: '主题定制', href: '#theming', icon: 'palette' },
        ],
      },
      {
        title: '链接',
        items: [
          { label: 'GitHub', href: 'https://github.com/bosens-China/lulu-static', icon: 'github', external: true },
          { label: '敬请期待', href: '#soon', disabled: true },
        ],
      },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuMenu>

export const Default: Story = {
  render: (args) => ({
    components: { LuMenu },
    setup: () => ({ args }),
    template: `
      <div style="max-width:560px;">
        <LuMenu v-bind="args" />
      </div>
    `,
  }),
}
