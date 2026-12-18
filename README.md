# lulu-for-vuestatic

面向 **[`vite-plugin-vue-static`](https://www.npmjs.com/package/vite-plugin-vue-static)（Vue Static Template）** 打造的官方示范组件库，基于腾讯阅文 **LuLu UI (Edge)** 视觉与交互语义重构，共包含 **39 个零 VDOM 现代组件**。

> **为什么做这个项目？**
> 用一套真实、覆盖表单验证 / 分页表格 / Top Layer 气泡 / 抽屉 / 命令搜索 / 全局配置的中大型组件库，直观展示 `vite-plugin-vue-static` 的核心能力：**继续写标准 Vue 3.5 SFC，但静态组件编译为 0 B JS，交互组件编译为细粒度原生 DOM 绑定，告别运行时虚拟 DOM 开销。**

## 核心特性

- **0 B 起步按需编译**：每个组件提供独立 subpath 导出（如 `lulu-for-vuestatic/LuButton.vue`），单按钮页面严格产出 `0.0 KB JS`。
- **默认 `auto` 三态主题**：内置 `useTheme()` 组合式函数，默认跟随系统 `prefers-color-scheme`，支持 `Auto / Light / Dark（现代纯黑暗黑）` 实时切换与 `--ui-*` CSS 变量定制。
- **零原子化 CSS 依赖**：无需 Tailwind 或 UnoCSS，配套 0 B JS 的 `<LuConfigProvider>` 支持全局与嵌套局部配置覆盖。
- **全站文档自举**：独立「使用指南」与 39 个 Markdown 驱动的组件文档页，全部由本组件库与 `vite-plugin-vue-static` 构建，内置双主题 Shiki 代码与 API 表格语义高亮。
- **完整工程保障**：Storybook 11 组件交互用例、`node:test` 单元测试、ESLint + `vue-tsc` 静态检查与 GitHub Actions 自动部署文档站。

## npm 发布状态（待办）

已核验包名 **`lulu-for-vuestatic`** 在 npm Registry 上可用，相关文档与 subpath 导出均已按该包名就绪；**首次发布至 npm 仓库已记录在 [`TODO.md`](./TODO.md) 作为待完成任务**。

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
