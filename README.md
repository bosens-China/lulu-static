<p align="center">
  <img src="https://raw.githubusercontent.com/bosens-China/lulu-static/main/.github/banner.jpg" alt="LuLu Static — Zero-VDOM Vue 3.5 Component Library" width="100%" />
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@vue-static-template/lulu"><img src="https://img.shields.io/npm/v/@vue-static-template/lulu?color=2a80eb&label=npm" alt="npm version" /></a>
  <a href="https://bosens-china.github.io/lulu-static/"><img src="https://img.shields.io/badge/docs-online-2a80eb" alt="Online Docs" /></a>
  <a href="https://bosens-china.github.io/lulu-static/llms.txt"><img src="https://img.shields.io/badge/llms.txt-ready-1cad70" alt="llms.txt" /></a>
  <a href="https://github.com/bosens-China/lulu-static/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-4c5161" alt="MIT License" /></a>
</p>

# LuLu Static (`@vue-static-template/lulu`)

面向 [`vite-plugin-vue-static`](https://www.npmjs.com/package/vite-plugin-vue-static)（Vue Static Template）打造的零 VDOM Vue 3.5 SFC 组件库，基于 LuLu UI (Edge) 视觉与交互语义重构，内置 **54 个按需编译组件**，覆盖 **基础、布局、导航、表单、内容与文档、数据与营销、浮层、反馈** 8 大分类。

在保持标准 Vue 3.5 SFC 写法的前提下，静态组件于构建期擦除为 **0 B JS**，交互组件编译为细粒度原生 DOM 绑定，无需引入运行时虚拟 DOM 或原子化 CSS 框架。

- **在线文档**：https://bosens-china.github.io/lulu-static/
- **AI 索引（`llms.txt`）**：https://bosens-china.github.io/lulu-static/llms.txt

## 核心能力

| 维度 | 说明 |
| :--- | :--- |
| 按需静态编译 | 54 个组件均提供独立子路径导出（`@vue-static-template/lulu/Lu*.vue`），纯展示组件严格产出 0 B JS |
| 文档与建站开箱即用 | 内置 `@vue-static-template/lulu/prose.css`、`LuProse`、`LuImage`、`LuDemoBlock`、`LuToc`（原生兼容 `usePage().headings`）、`LuPager`、`LuMenu`、`LuContainer`、`LuGrid`、`LuBackTop` 等全套内容站与官网组件 |
| 原生 CSS 令牌 | 基于 `--ui-*` 与 `--lu-*` 三层 CSS 变量，不依赖 Tailwind / UnoCSS / 预处理器，支持 `<LuConfigProvider>` 零 JS 局部覆写 |
| 默认 `auto` 三态主题 | 内置 `useTheme()` 与首屏防闪烁脚本 `buildThemeInitScript()`，支持跟随系统 / 浅色 / 现代纯黑暗黑实时切换 |
| AI 友好 | 仓库内置 Agent Skill（`skills/lulu-static/SKILL.md`），文档站同步提供 `llms.txt`、`llms-full.txt` 与单篇 Markdown 端点 |

## 快速上手

### 1. 安装

需要 `vite >= 8.4.0` 与 `vite-plugin-vue-static >= 0.7.0`（推荐 `0.16.0+`，无需额外安装 `vue` 包）：

```bash
pnpm add @vue-static-template/lulu
```

> **pnpm 10+ / 12+ 安装提示**：若遇到 `ERR_PNPM_IGNORED_BUILDS`（来自传递依赖 `esbuild`），可运行 `pnpm approve-builds`，或在 `pnpm-workspace.yaml` 中配置 `allowBuilds: { esbuild: true }`（pnpm 12+）/ `onlyBuiltDependencies: [esbuild]`（pnpm 10–11）。pnpm 12+ 若提示 `Packages awaiting approval: @vue-static-template/lulu (skills)`，按提示确认放行内置 Agent Skill 即可。

### 2. 引入令牌与组件

在入口布局引入一次设计令牌 `tokens.css`，页面内按子路径导入所需组件：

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

### 3. 主题切换与首屏防闪烁

```ts
import { useTheme } from '@vue-static-template/lulu/composables/useTheme'

const { mode, isDark, toggleMode, selectPreset, resetTheme } = useTheme()
```

如需在首屏渲染前同步主题避免闪烁，可通过 Vite 插件 `transformIndexHtml` 注入 `buildThemeInitScript()`：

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

### 4. 接入 AI（Agent Skill & `llms.txt`）

从仓库安装内置 Skill（引导 AI 直接按需阅读线上 `llms.txt` 与单篇 Markdown 文档，无需维护本地副本）：

```bash
npx skills add bosens-China/lulu-static
```

或在 AI 编程工具中直接引用线上索引：

- 轻量索引：`https://bosens-china.github.io/lulu-static/llms.txt`
- 完整单文件：`https://bosens-china.github.io/lulu-static/llms-full.txt`

## 协议

[MIT License](https://github.com/bosens-China/lulu-static/blob/main/LICENSE) © 2026 yliu
