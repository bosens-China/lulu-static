import type { Preview } from '@storybook/vue3-vite'
import '../packages/lulu/src/tokens.css'

const preview: Preview = {
  initialGlobals: {
    theme: 'light',
  },
  globalTypes: {
    theme: {
      name: '主题模式',
      description: '切换 LuLu Edge 明暗双主题',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: '浅色主题 (Light)' },
          { value: 'dark', title: '深色主题 (Dark)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (story, context) => {
      const mode = context.globals.theme === 'dark' ? 'dark' : 'light'
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', mode === 'dark')
        document.documentElement.dataset.theme = mode
        document.body.style.backgroundColor = 'var(--ui-page-bg, #ffffff)'
        document.body.style.color = 'var(--ui-dark, #4c5161)'
        document.body.style.fontFamily = 'var(--ui-font-sans, system-ui, sans-serif)'
      }
      return {
        components: { story },
        template: '<div style="padding: 16px;"><story /></div>',
      }
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'padded',
  },
}

export default preview
