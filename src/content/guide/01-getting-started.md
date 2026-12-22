---
slug: getting-started
title: 快速上手
group: 快速开始
order: 1
summary: 了解 LuLu Static（@vue-static-template/lulu）的定位与安装方式，快速搭建基于 vite-plugin-vue-static 的零 VDOM 应用。
---

## 简介

**LuLu Static**（npm 包名 `@vue-static-template/lulu`）是面向 [`vite-plugin-vue-static`](https://www.npmjs.com/package/vite-plugin-vue-static) 构建的官方 Vue 3.5 SFC 组件库，基于 LuLu UI (Edge) 设计语义实现，包含 54 个常用组件。

- **标准 Vue 3.5 SFC 语法**：使用 `<script setup lang="ts">`、类型化 `defineProps` / `defineEmits`、插槽与按需响应式 API。
- **按需静态编译**：静态组件在构建期编译为纯 HTML + CSS（0 B JS），交互组件编译为细粒度原生 DOM 绑定，不引入 VDOM 运行时。
- **原生 CSS 设计令牌**：不依赖 Tailwind、UnoCSS 或预处理器，通过 `--ui-*` 与 `--lu-*` 变量支持亮暗双色与局部覆盖。

## 环境要求

- Node.js `>= 20`（推荐 `22+`）
- Vite `>= 8.4.0`、`vite-plugin-vue-static@0.7.0+`（推荐 `0.16.0+`）
- 无需安装 `vue` 包：在 `src/env.d.ts` 中添加 `/// <reference types="vite-plugin-vue-static/client" />`，并在 `.vue` 中从 `vite-plugin-vue-static` 导入响应式原语与编译期宏

## 安装

```bash
pnpm add -D vite vite-plugin-vue-static
pnpm add @vue-static-template/lulu
```

> **pnpm 10+ / 12+ 安装提示**：若遇到 `ERR_PNPM_IGNORED_BUILDS`（来自传递依赖 `esbuild`），可运行 `pnpm approve-builds`，或在项目根目录 `pnpm-workspace.yaml` 中显式放行：
>
> ```yaml
> # pnpm 12+
> allowBuilds:
>   esbuild: true
>
> # pnpm 10–11
> onlyBuiltDependencies:
>   - esbuild
> ```
>
> pnpm 12+ 若提示 `Packages awaiting approval: @vue-static-template/lulu (skills)`，这是包内随附的 Agent Skill 需确认安装，按终端交互提示允许即可（不影响组件库构建）。

> 若从仓库源码直接体验，可使用 `pnpm` workspace 或 Git 依赖方式引入。

## 配置 `vite.config.ts`

在 Vite 配置中注册 `vueStatic()` 插件，自动识别 `src/pages/` 下的 Vue SFC 页面与嵌套布局：

```ts
import { defineConfig } from 'vite'
import { vueStatic } from 'vite-plugin-vue-static'

export default defineConfig({
  plugins: [
    vueStatic({
      cleanUrls: false,
      hash: 'external',
    }),
  ],
})
```

## 引入样式与组件

在根布局（如 `src/pages/(site)/layout.vue`）中引入一次设计令牌，然后在页面中按组件子路径按需导入：

```vue
<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuSpace from '@vue-static-template/lulu/LuSpace.vue'
import LuPopover from '@vue-static-template/lulu/LuPopover.vue'
</script>

<template>
  <LuSpace size="md" align="center">
    <LuButton variant="primary" icon="zap">开始构建</LuButton>
    <LuPopover title="确认部署？" :confirm="true" confirm-variant="primary">
      <template #trigger>
        <LuButton variant="default">气泡确认</LuButton>
      </template>
    </LuPopover>
  </LuSpace>
</template>

<style>
@import '@vue-static-template/lulu/tokens.css';
</style>
```

## 下一步

- [按需引入与零 JS](./on-demand.html)：查看静态与交互组件的编译分层及产物体积。
- [主题切换与暗黑模式](./theming.html)：配置默认 `auto` 三态主题与首屏防闪烁脚本。
- [定制主题](./custom-theme.html)：查阅 `--ui-*` 与 `--lu-*` 三层设计令牌。
- [接入 AI](./ai-integration.html)：安装内置 Skill 并通过 `llms.txt` 让 AI 按需读取最新文档。
- [组件总览](../components/index.html)：浏览全部 54 个组件的示例与 API。
