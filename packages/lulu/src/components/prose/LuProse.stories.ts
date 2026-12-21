import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuProse from './LuProse.vue'

const meta: Meta<typeof LuProse> = {
  title: '内容与文档/LuProse',
  component: LuProse,
  tags: ['autodocs'],
  args: {
    size: 'md',
    maxWidth: '720px',
    copyable: false,
    zoomable: false,
    html: `<h2>LuProse 排版容器</h2>
<p>内置 <code>.lu-prose</code> 与 <code>.md-prose</code> 双作用域别名，覆盖标题锚点、列表、提示块、代码与表格。</p>
<div class="lu-callout" data-callout="info"><div class="lu-callout-title">提示</div><p>零运行时依赖，默认 0 B JS。</p></div>
<pre><code>import LuProse from '@vue-static-template/lulu/LuProse.vue'</code></pre>`,
  },
}

export default meta
type Story = StoryObj<typeof LuProse>

export const Default: Story = {}

export const Interactive: Story = {
  args: {
    copyable: true,
    zoomable: true,
  },
}
