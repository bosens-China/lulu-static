import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCarousel from './LuCarousel.vue'

const meta: Meta<typeof LuCarousel> = {
  title: '数据与营销/LuCarousel',
  component: LuCarousel,
  tags: ['autodocs'],
  argTypes: {
    itemsPerView: { control: 'select', options: [1, 2, 3] },
    arrows: { control: 'boolean' },
    dots: { control: 'boolean' },
    loop: { control: 'boolean' },
    autoplay: { control: 'number' },
    gap: { control: 'number' },
  },
  args: {
    itemsPerView: 1,
    arrows: true,
    dots: true,
    loop: true,
    autoplay: 0,
    gap: 16,
    slides: [
      { badge: '01', title: '零 VDOM 编译内核', description: '静态内容零 JS 输出，交互逻辑细粒度 DOM 绑定。' },
      { badge: '02', title: '原生 CSS 双主题', description: '亮暗中性灰配色遵循 WCAG AA 可读标准。' },
      { badge: '03', title: 'Scroll Snap 滑块', description: '原生触摸惯性吸附搭配键盘无障碍切换。' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof LuCarousel>

export const Default: Story = {}

export const TwoColumns: Story = {
  args: {
    itemsPerView: 2,
    loop: false,
  },
}
