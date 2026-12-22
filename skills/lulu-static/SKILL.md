---
name: lulu-static
description: 'Use LuLu Static (@vue-static-template/lulu) — the official 54-component zero-VDOM Vue 3.5 SFC component library for vite-plugin-vue-static across 8 categories — with subpath imports, prose.css, native CSS design tokens (--ui-* / --lu-*), auto/light/dark theming, and LuConfigProvider. Trigger whenever installing, configuring, styling, or building pages with @vue-static-template/lulu.'
---

# LuLu Static (`@vue-static-template/lulu`)

面向 `vite-plugin-vue-static` 的官方零 VDOM Vue 3.5 SFC 组件库（54 个按需编译组件，覆盖基础、布局、导航、表单、内容与文档、数据与营销、浮层、反馈 8 大分类，原生 CSS 变量驱动亮暗双色主题）。

## 查阅最新线上文档（唯一权威来源）

本 Skill 不在本地维护组件与指南文档副本。编写代码、查询组件 Props / Events / Slots / CSS Tokens 或排查主题配置前，**先读取线上 `llms.txt` 索引，再按需仅抓取涉及的单篇 Markdown 文档**：

- 文档索引（优先读取）：`https://bosens-china.github.io/lulu-static/llms.txt`
- 单篇指南：`https://bosens-china.github.io/lulu-static/llms/guide/<slug>.md`
- 单篇组件文档：`https://bosens-china.github.io/lulu-static/llms/components/<slug>.md`
- 全站单文件（仅需通览全部组件时使用）：`https://bosens-china.github.io/lulu-static/llms-full.txt`
- 在线文档站：`https://bosens-china.github.io/lulu-static/`

不要凭记忆猜测组件属性名、事件签名或 CSS Token 名称；涉及具体组件时，一律先从 `llms.txt` 定位对应 `.md` 地址并阅读线上原文。

## 核心使用约定

1. **按子路径独立导入**：组件统一按 `@vue-static-template/lulu/Lu<Name>.vue` 导入（静态组件构建期保持 0 B JS，其中 31 个纯无状态展示/布局组件在 `vite-plugin-vue-static >= 0.12.0` 中支持直接内联至动态 `v-if` / `v-for` 块内），并在根布局或全局样式中引入一次 `@vue-static-template/lulu/tokens.css`（渲染 Markdown / 文档页面时可按需引入 `@vue-static-template/lulu/prose.css`）。
2. **遵循零 VDOM SFC 边界**：页面与组件必须使用 `<script setup lang="ts">` 与 Vue 3.5 短写指令（`:attr` / `@event` / `#slot` / `v-model`），响应式原语与编译期宏须从 `vite-plugin-vue-static`（组合式函数可用 `vite-plugin-vue-static/reactivity`）导入，不要从 `'vue'` 导入运行时 API；不使用 Options API、`reactive`、`onMounted`、Tailwind / UnoCSS 或 `<Teleport>` / `<Transition>`。
3. **主题、全局配置与 Markdown 目录直连**：通过 `@vue-static-template/lulu/composables/useTheme`（默认 `auto` 跟随系统；单图标亮暗按钮用 `toggleDark()`，三态切换/设置面板用 `toggleMode()`）与 `buildThemeInitScript()` 管理亮暗切换和首屏防闪烁；通过 0 B JS 的 `<LuConfigProvider>` 进行全局或局部密度、主色、圆角与 Token 覆盖；`LuToc` 原生兼容 `vite-plugin-vue-static >= 0.15.0` 的 `usePage().headings`（`{ id, text, depth }`），无需手动映射字段即可渲染目录。
4. **配套编译器约束**：涉及 `vite-plugin-vue-static` 路由、布局或编译语法时，可结合其线上文档 `https://bosens-china.github.io/Vue-static-template/llms.txt` 一并核对。
