import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuImage from './LuImage.vue'

const sampleImg =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'><rect width='800' height='450' fill='%232a80eb'/><text x='400' y='236' fill='%23fff' font-family='system-ui,sans-serif' font-size='34' font-weight='700' text-anchor='middle'>LuImage Preview</text></svg>"

const meta: Meta<typeof LuImage> = {
  title: '内容与文档/LuImage',
  component: LuImage,
  tags: ['autodocs'],
  args: {
    src: sampleImg,
    alt: '示例图片',
    caption: '支持 aspectRatio、fit、radius 与原生灯箱预览',
    aspectRatio: '16/9',
    fit: 'cover',
    radius: '',
    width: '400px',
    loading: 'lazy',
    preview: false,
  },
}

export default meta
type Story = StoryObj<typeof LuImage>

export const Default: Story = {}

export const WithPreview: Story = {
  args: {
    preview: true,
  },
}
