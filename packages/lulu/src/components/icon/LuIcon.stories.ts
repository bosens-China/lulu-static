import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuIcon from './LuIcon.vue'
import type { LuIconName } from '../../utils/icons'

const meta: Meta<typeof LuIcon> = {
  title: '基础/LuIcon',
  component: LuIcon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: ['sun', 'moon', 'palette', 'menu', 'x', 'check', 'copy', 'code', 'search', 'sliders', 'settings', 'info'],
    },
    size: { control: { type: 'number', min: 12, max: 48, step: 2 } },
    strokeWidth: { control: { type: 'number', min: 1, max: 3, step: 0.25 } },
  },
  args: {
    name: 'palette',
    size: 20,
    strokeWidth: 1.75,
  },
}

export default meta
type Story = StoryObj<typeof LuIcon>

export const Default: Story = {}

const gallery: LuIconName[] = [
  'sun', 'moon', 'palette', 'menu', 'x', 'check', 'copy', 'code',
  'search', 'sliders', 'settings', 'info', 'check-circle', 'alert-triangle',
  'alert-circle', 'panel-right', 'layout-grid', 'shield-check', 'zap', 'package',
]

export const IconGallery: Story = {
  render: () => ({
    components: { LuIcon },
    setup: () => ({ gallery }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:10px;">
        <div
          v-for="name in gallery"
          :key="name"
          style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;border:1px solid var(--ui-border);border-radius:var(--ui-radius);"
        >
          <LuIcon :name="name" :size="20" />
          <code style="font-size:11px;color:var(--ui-gray);">{{ name }}</code>
        </div>
      </div>
    `,
  }),
}
