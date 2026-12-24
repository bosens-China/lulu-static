# AGENTS.md — LuLu Static (`@vue-static-template/lulu`) 项目协作指南

本文件约定面向人类协作者与 AI Coding Agent 的架构原则、编码红线与验收流程，确保项目在持续演进中始终保持 **零 VDOM、0 B 起步按需编译、全站文档自举与可维护性**。

---

## 1. 项目定位与技术栈

- **定位**：面向 [`vite-plugin-vue-static`](https://www.npmjs.com/package/vite-plugin-vue-static)（Vue Static Template）的官方示范组件库，基于腾讯阅文 **LuLu UI (Edge)** 视觉与交互语义重构，共 54 个零 VDOM 现代组件，分为 8 大分类：`基础`、`布局`、`导航`、`表单`、`内容与文档`、`数据与营销`、`浮层`、`反馈`（MIT License · © 2026 **yliu**）。
- **核心目标**：以真实中大型组件库与自举文档站，验证并展示 `vite-plugin-vue-static` 的核心能力——标准 Vue 3.5 SFC 书写体验，静态组件编译为 **0 B JS**，交互组件编译为细粒度原生 DOM 绑定。
- **核心依赖**：`vite-plugin-vue-static`（当前 `0.20.0`）、Oxlint（`1.99+`，含 `vite-plugin-vue-static/oxlint` 外部宏规则）、TypeScript 7.1 Content Mapper（`tsc --noEmit --runExternalCode`，零 `vue-tsc`）、Vite 8（`>= 8.4.4` / Rolldown）、原生 CSS（**零原子化 CSS 框架**，严禁引入 Tailwind / UnoCSS / Sass / Less）、Markdown-it + gray-matter + Shiki（构建期双主题代码与 API 表格高亮，0 B 运行时 JS）、Storybook 11（开发期预览，通过 `viteFinal` 正则将框架包映射至 `vue`）、`node:test` + `tsx`。

---

## 2. 目录结构与模块边界

```text
packages/lulu/src/
  tokens.css                       # 三层设计令牌：Global / Semantic (--ui-*) -> Component (--lu-*)
  prose.css                        # 共享 Markdown 与 API 表格排版样式（@vue-static-template/lulu/prose.css）
  types.ts                         # 零运行时纯 TypeScript 公开类型汇总入口（@vue-static-template/lulu/types）
  composables/                     # useTheme（默认 auto 三态）、useLightTip、useClipboard
  utils/                           # 纯逻辑/命令式工具（clipboard / command / config / display / icons / layout / light-tip / pagination / prose / range / table / theme / toc / validate）
  components/<name>/               # 按文件夹组织每个组件
    Lu<Name>.vue                   # 组件实现（样式中所有 var(--lu-*, var(--ui-*, fallback)) 必须带兜底值）
    index.md                       # 组件文档与 frontmatter（驱动目录、搜索、ImportBar、API/Token 表与 demo 渲染）
    demos/*.vue                    # 可交互演示 SFC（统一使用 @vue-static-template/lulu/... 包名导入）
    *.stories.ts                   # Storybook 11 用例（统一中文分类 + autodocs）
    *.test.ts                      # 可选单元测试

src/
  content/guide/*.md               # 8 篇独立「使用指南」（01..08 编号，归为「快速开始」「内容与建站」「主题与架构」3 组）
  styles/prose.css                 # 复用 @vue-static-template/lulu/prose.css 的共享 Prose / API 表格样式
  components/                      # 文档站壳层组件（SiteSearch ⌘K、HeaderThemeToggle、ThemeCustomizerDrawer、ImportBar、SiteFooter 等）
  utils/                           # Markdown 解析、Shiki 与 API 表语义高亮、代码复制委托、组件/指南/搜索索引、llms 文档生成
  pages/
    (site)/                        # 文档站主路由组（layout.vue + index.vue + guide/* + components/*）
    minimal-button.vue             # 0 B JS 严格基准验证页（禁止引入任何交互脚本）
    minimal-pagination.vue         # 单交互组件按需产物体积验证页
```

---

## 3. Vue Static Template 编写红线

修改任何 `.vue` 文件前，优先遵守 `.agents/skills/vue-static-template/SKILL.md` 与以下实测规范：

1. **脚本块**：有脚本时必须写 `<script setup lang="ts">`，纯静态组件可省略脚本块；使用 Vue 3.5 `defineProps<...>()` 解构默认值，**禁止 `withDefaults()`、Options API、顶层 `await`、JSX/TSX**。
2. **样式块与共享 CSS**：只写原生 CSS（`<style>` / `<style scoped>`），支持现代 CSS 嵌套、`:has()`、`color-mix()` 与相对路径 `@import`；跨路由/跨组件共享的外部 CSS 直接在 `<script setup lang="ts">` 写副作用导入（如 `import '@/styles/prose.css'`），按层叠顺序自动去重并入站点 CSS 产物（默认 `build.cssCodeSplit: true` 下产出 `assets/css/common-[hash].css` + `assets/css/pages/*.css`）且保持 **0 B JS**；**禁止 CSS 预处理器与原子化 CSS 框架**。
3. **指令唯一短写**：属性只用 `:attr` / `v-bind="obj"`，原生表单与自定义组件均支持 `v-model` / `v-model:arg`（含 `.trim` / `.number`），事件只用 `@event="handler"` 或 `@event="handler(args)"`（修饰符仅 `.prevent` / `.stop` / `.once`），插槽只用 `#name` 与静态 `<slot :name="staticExpr">`；**禁止 `v-bind:`、`v-on:`、`v-slot:`、模板内联赋值与匿名箭头函数**。
4. **零 VDOM 运行时边界与导入来源**：`.vue` 内按需从 `vite-plugin-vue-static` 显式导入 `ref`、`computed`、`watch`、`watchEffect`、`useTemplateRef`、`useId`、`definePageMeta`，`.ts` 组合式函数（`useTheme` / `useLightTip`）从 `vite-plugin-vue-static/reactivity` 导入（严禁从 `'vue'` 导入运行时符号，纯 `import type` 除外）；**禁止 `reactive`、`shallowRef`、`toRefs`、`onMounted` 等生命周期、自定义指令以及 `<Teleport>` / `<Transition>` / `<KeepAlive>` / `<component :is>`**。
5. **自举实测避坑清单**：
   - `definePageMeta({ title, description, lang, meta })` 支持字符串字面量及构建期可静态求值的常量与模板字符串，禁止引用 `ref` / `computed` 或浏览器运行时变量（否则触发 `[INVALID_PAGE_META]`）。
   - 静态模板表达式不可直接调用 `<script setup>` 内定义的本地辅助函数，应先在 `<script setup>` 预计算为常量（否则触发 `[STATIC_EVAL_ERROR]`）。
   - `v0.6.0+` 原生支持自定义组件 `v-model` / `v-model:arg`、父传子响应式 props（自动按需生成细粒度 `update()` 同步，静态传参保持 0 B 开销）以及 `defineProps`/`defineEmits` 跨文件导入类型与交叉类型。
   - **内联空白折叠**：`vite-plugin-vue-static` 会裁剪相邻内联标签（如 `<span>`）间及插值首尾的空白，行内分段文本须用 CSS `margin` / `gap` 控制间距，不要依赖源码空格。
   - **双运行时（SSG + Storybook 11）一致**：组件 class/style 派生优先写在 `<template :class="[...]">`（而非 `<script setup>` 顶层普通 `const`），既保持 SSG 0 B JS，又让 Storybook 11 Controls 实时响应。
   - **原生表单与重置**：表单控件不要用动态 `:value`/`:checked`/`:selected` 覆写 HTML 初始属性（会破坏 `form.reset()` 的 `defaultValue`/`defaultChecked`/`defaultSelected`）；有状态表单控件须监听所属 `form` 的 `reset` 事件恢复初值，并暴露 `id?: string` 对接 `LuFormItem`。
   - **原生 Top Layer 与禁用穿透**：弹窗/抽屉/气泡/下拉/轻提示统一采用原生 `<dialog>` 或 Popover API 进入 Top Layer（`popover="auto"` 触发器须用 `@pointerdown` 记录 `wasOpenOnPress` 防止 light-dismiss 后点击瞬间重开）；禁止对 `:disabled` 按钮写 `pointer-events: none`，并在浮层 `#trigger` 显式拦截 `[disabled], [aria-disabled="true"]`。
   - **空插槽与作用域样式**：含可选插槽的头部/页脚容器优先用 CSS `:empty` / `:has(...:empty)` 折叠，避免 `v-if="title"` 误裁剪 `#header`/`#extra`；`<style scoped>` 中为插槽内容（如 `LuTable` `#body`/`#tbody`）写的样式必须加 `:deep(...)`。
   - **0 B JS 剪枝防泄漏**：纯命令式 DOM 工具（如 `utils/light-tip.ts`）保持无 `ref` 且不以 `use*` 命名，避免顶层调用阻断调用方（如无 header 的 `LuCodeBlock`）的 0 B JS 静态剪枝。
   - 优先利用原生 HTML / CSS 能力保持组件 **0 B JS**（如 `<details name="...">` 原生手风琴、`<dialog>` + Top Layer、Popover API、`input[type=radio/checkbox]`、`LuConfigProvider` CSS 变量穿透）。

---

## 4. 组件库与文档站设计约定

- **包管理与发包约束**：唯一包管理器为 **`pnpm`**（禁止混入 `bun.lock` / `package-lock.json`）；`package.json` 仅保留 `peerDependencies`（`vite-plugin-vue-static`，不再要求下游安装 `vue`），开发/文档/测试依赖全放 `devDependencies`；`files` 显式排除 `demos/**`、`*.stories.ts`、`*.test.ts` 与组件 `*.md`；暂不引入运行时 i18n（多语言延后考虑）。
- **单文件行数红线**：`src/` 与 `packages/lulu/src/` 下任意源码文件不得超过 **400 行**；超限时按职责拆分工具函数、样式或子组件。
- **文档自举优先**：文档站所有布局、导航、搜索、抽屉、标签、分割线、代码块均须优先使用本组件库自身组件；若缺少通用能力，先沉淀到 `packages/lulu/src/components/` 再回灌文档站。
- **三层 CSS Token 与对比度约定**：遵循 `Global (--ui-*) -> Semantic (--ui-*) -> Component (--lu-*)` 三层体系；在 `:root` 预求值的派生变量（`--ui-focus-ring`、`--ui-list-selected`）须在 `LuConfigProvider`（`utils/config.ts`）覆盖主色时同步派生（暗黑悬停应提亮而非压暗）；`warning` 实心变体（`LuButton`/`LuTag`/`LuBadge`）前景字统一为 `#18181b` 以满足 WCAG AA。
- **组件文档与 Demo 规范**：
  - 组件页标题下方由 `importPath` 自动渲染 1 行可复制 `ImportBar`，`index.md` 首屏直达 `:::demo` 交互演示；所有 `demos/*.vue` 统一使用 `@vue-static-template/lulu/...` 包名子路径导入（严禁相对路径）。
  - API 表每行仅写单个属性（严禁 `/` 合并破坏 Shiki 高亮），并独立分节为 `## Props`、`## Events`、`## Slots`、`## CSS Tokens`（无内容直接省略，不造 `—` 假行）。
  - 构建期自动为 API 表注入 `.md-table--api` 与 `data-api-col`/`data-label`，在 H5（`<= 768px`）纯 CSS 转为纵向属性卡片（0 B JS）；普通数据对照表在 H5 保持表格形态并采用 `min-width` + 首列 `sticky` 横滑。
- **新增组件 Checklist**：
  1. 在 `packages/lulu/src/components/<name>/` 下创建 `Lu<Name>.vue`、`index.md`、`demos/*.vue`；
  2. 在 `package.json` 的 `exports` 中添加 `./Lu<Name>.vue` 子路径导出；
  3. 在 `src/utils/demo-registry.ts`（及对应分类 demo 渲染组件）中注册新 demo；
  4. 运行 `pnpm test` 验证所有 Markdown frontmatter、demo 引用与工具逻辑通过。
- **主题与 H5 响应约定**：
  - 主题默认 **`auto`**（跟随 `prefers-color-scheme`），暗黑模式采用现代深黑中性灰体系（`#09090b` / `#111113` / `#18181b` / `#27272a`）。
  - H5 窄屏（`<= 960px`）下，指南与组件文档页通过 `<LuLayout :hide-sider-on-mobile="true">` 隐藏常驻侧边栏，改用顶部 44px 吸顶目录栏 + 左侧 `<LuDrawer>` 按需展开，确保首屏直达正文且零横向溢出。
  - 全站页脚保持极简，仅展示项目名称、定位与 `MIT License · © 2026 yliu`，不堆砌冗余右侧链接。

---

## 5. 开发命令与验收回归流程

```bash
pnpm run dev              # 启动文档站（端口 3000，容器内 DISABLE_HMR=true 时改动后需重启服务）
pnpm run check            # vue-static check --full：路由类型生成 + 全站 SFC/链接/必填 Props 校验
pnpm run typecheck        # TS 7.1 Content Mapper 原生类型检查（tsc --noEmit --runExternalCode）
pnpm run lint             # Oxlint（含 vite-plugin-vue-static/oxlint 外部编译期宏校验）
pnpm test                 # node:test + tsx：全量工具单测 + 54 组件/8 指南 Markdown 完整性校验
pnpm run build            # 全站静态构建至 dist/（验证 64 页与产物体积）
pnpm run verify           # 一键全门禁：check -> typecheck -> lint -> test -> build
pnpm run storybook        # 启动 Storybook 11 组件交互测试
```

### 每次升级 `vite-plugin-vue-static` 或重大改动后的标准审查流

> 详细 8 维 `dist/` 产物扫描与无头浏览器 CLI 截屏验收步骤见 `.agents/skills/lulu-release-verify/SKILL.md`。

1. **同步技能与依赖**：核对 `vite-plugin-vue-static` 版本与 `.agents/skills/vue-static-template/SKILL.md` 是否同步更新；若升级刚发布的上游版本，同步更新 `pnpm-workspace.yaml` 中的 `minimumReleaseAgeExclude` 并重建 `pnpm-lock.yaml`。
2. **单测、类型与打包检查**：运行 `pnpm run verify` 与 `pnpm pack --dry-run`，确认 0 报错且无测试/演示/文档泄漏。
3. **产物深度审查（`pnpm run build`）**：
   - 验证 `dist/minimal-button.html` 严格包含 **0 个外部 `<script>` 标签**（0 B JS 底线）；
   - 检查 `dist/assets/js/components/` 是否存在纯静态组件泄漏 JS 或 SHA-256 字节完全一致的重复脚本变体；
   - 检查 `dist/assets/js/vendor/` 无业务模块重复打包且无裸副作用 vendor 导入告警，检查 `dist/assets/css/` 合并产物（`common-[hash].css` 与 `pages/*.css`）无残留 `:deep(`、无未解析 `@import` 或断链；
   - 检查 `src/` 与 `packages/lulu/src/` 无超过 400 行的源码文件。
4. **真实浏览器回归**：
   - 桌面端（`1440×900`）与移动端（`390×844`）抽检核心路由（首页、指南、组件文档、交互 demo），核验控制台 **0 Error**、无横向溢出、交互（三态主题、⌘K 搜索、调色盘、分段器、分页表格、移动端抽屉）正常。
5. **沉淀记录**：
   - 若复测通过或发现上游编译器新缺陷，将复现输入、编译产物、根因与修复建议记录至 `DOGFOODING_REPORT.md`，并同步更新 `TODO.md`。
