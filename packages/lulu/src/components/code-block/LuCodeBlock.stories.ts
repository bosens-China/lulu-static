import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuCodeBlock from './LuCodeBlock.vue'

const sampleCode = `<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
</script>

<template>
  <LuButton variant="primary" icon="zap">0 B JS 按钮</LuButton>
</template>`

const meta: Meta<typeof LuCodeBlock> = {
  title: '数据/LuCodeBlock',
  component: LuCodeBlock,
  tags: ['autodocs'],
  args: {
    title: 'QuickStart.vue',
    lang: 'vue',
    code: sampleCode,
    showHeader: true,
  },
}

export default meta
type Story = StoryObj<typeof LuCodeBlock>

export const Default: Story = {}
