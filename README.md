# LuLu Static (`@vue-static-template/lulu`)

面向 **[`vite-plugin-vue-static`](https://www.npmjs.com/package/vite-plugin-vue-static)（Vue Static Template）** 打造的官方零 VDOM 组件库，基于腾讯阅文 **LuLu UI (Edge)** 视觉与交互语义重构，共包含 **39 个零 VDOM 现代组件**。

- **文档站点**：[https://bosens-china.github.io/lulu-static/](https://bosens-china.github.io/lulu-static/)
- **npm 包名**：`@vue-static-template/lulu`

> **为什么做这个项目？**
> 用一套真实、覆盖表单验证 / 分页表格 / Top Layer 气泡 / 抽屉 / 命令搜索 / 全局配置的中大型组件库，直观展示 `vite-plugin-vue-static` 的核心能力：**继续写标准 Vue 3.5 SFC，但静态组件编译为 0 B JS，交互组件编译为细粒度原生 DOM 绑定，告别运行时虚拟 DOM 开销。**

## 核心特性

- **0 B 起步按需编译**：每个组件提供独立 subpath 导出（如 `@vue-static-template/lulu/LuButton.vue`），单按钮页面严格产出 `0.0 KB JS`。
- **默认 `auto` 三态主题**：内置 `useTheme()` 组合式函数，默认跟随系统 `prefers-color-scheme`，支持 `Auto / Light / Dark（现代纯黑暗黑）` 实时切换与 `--ui-*` CSS 变量定制。
- **零原子化 CSS 依赖**：无需 Tailwind 或 UnoCSS，配套 0 B JS 的 `<LuConfigProvider>` 支持全局与嵌套局部配置覆盖。
- **全站文档自举**：独立「使用指南」与 39 个 Markdown 驱动的组件文档页，全部由本组件库与 `vite-plugin-vue-static` 构建，内置双主题 Shiki 代码与 API 表格语义高亮。
- **完整工程保障**：Storybook 11 组件交互用例、`node:test` 单元测试、ESLint + `vue-tsc` 静态检查与 GitHub Actions 自动部署文档站。

## 安装

需要 `vue >= 3.5.0` 与 `vite-plugin-vue-static >= 0.6.0`：

```bash
pnpm add @vue-static-template/lulu
```

## 按需引入

在入口布局或全局样式中引入设计令牌 `tokens.css`，随后按需导入所需组件与工具即可：

```vue
<script setup lang="ts">
import '@vue-static-template/lulu/tokens.css'
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import { showLightTip } from '@vue-static-template/lulu/utils/light-tip'

function notify() {
  showLightTip('已保存配置', 'success')
}
</script>

<template>
  <LuButton variant="primary" @click="notify">保存</LuButton>
</template>
```

> 仅引入静态组件（如 `LuButton.vue`、`LuCard.vue`、`LuConfigProvider.vue`）时，构建产物保持严格 **0 B JS**。

## 主题与防闪烁（Anti-FOUC）配置

直接调用 `useTheme()` 即可在浏览器初始化时自动同步 `html.dark`、`data-lu-theme` 与亮/暗双极性品牌色：

```ts
import { useTheme } from '@vue-static-template/lulu/composables/useTheme'

const { mode, isDark, toggleMode, selectPreset, resetTheme } = useTheme()
```

如需在首屏渲染前消除暗黑模式或主题色闪烁，可使用 `buildThemeInitScript()` 将内联初始化脚本注入 `<head>`（例如在 Vite 插件的 `transformIndexHtml` 钩子中）：

```ts
import { buildThemeInitScript } from '@vue-static-template/lulu/utils/theme'

export function injectThemeInit() {
  return {
    name: 'lulu-theme-init',
    transformIndexHtml() {
      return [{ tag: 'script', children: buildThemeInitScript(), injectTo: 'head-prepend' as const }]
    },
  }
}
```

## 本地开发命令

```bash
pnpm install
pnpm run dev              # 启动文档站（端口 3000）
pnpm run lint             # ESLint + vue-tsc 类型检查
pnpm test                 # 运行单元测试与全量 Markdown 文档校验
pnpm run build            # 构建全站静态产物至 dist/
pnpm run storybook        # 启动 Storybook 11 组件交互测试
```

## 开源协议

[MIT License](./LICENSE) © 2026 **yliu**
