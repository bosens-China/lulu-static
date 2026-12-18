# AGENTS.md — `lulu-for-vuestatic` 项目协作指南

本文件约定面向人类协作者与 AI Coding Agent 的架构原则、编码红线与验收流程，确保项目在持续演进中始终保持 **零 VDOM、0 B 起步按需编译、全站文档自举与可维护性**。

---

## 1. 项目定位与技术栈

- **定位**：面向 [`vite-plugin-vue-static`](https://www.npmjs.com/package/vite-plugin-vue-static)（Vue Static Template）的官方示范组件库，基于腾讯阅文 **LuLu UI (Edge)** 视觉与交互语义重构，共 39 个零 VDOM 现代组件（MIT License · © 2026 **yliu**）。
- **核心目标**：以真实中大型组件库与自举文档站，验证并展示 `vite-plugin-vue-static` 的核心能力——标准 Vue 3.5 SFC 书写体验，静态组件编译为 **0 B JS**，交互组件编译为细粒度原生 DOM 绑定。
- **核心依赖**：`vite-plugin-vue-static`（当前 `0.5.0`）、Vite 8（Rolldown）、Vue 3.5、原生 CSS（**零原子化 CSS 框架**，严禁引入 Tailwind / UnoCSS / Sass / Less）、Markdown-it + gray-matter + Shiki（构建期双主题代码与 API 表格高亮，0 B 运行时 JS）、Storybook 11、`node:test` + `tsx`。

---

## 2. 目录结构与模块边界

```text
packages/lulu/src/
  tokens.css                       # 语义化 --ui-* 亮暗双色设计令牌（现代纯黑暗黑）
  composables/                     # useTheme（默认 auto 三态）、useLightTip
  utils/                           # 纯逻辑工具（config / icons / validate / table / pagination / range / theme）
  components/<name>/               # 按文件夹组织每个组件
    Lu<Name>.vue                   # 组件实现（样式中所有 var(--ui-*, fallback) 必须带兜底值）
    index.md                       # 组件文档与 frontmatter（驱动目录、搜索、API 表与 demo 渲染）
    demos/*.vue                    # 可交互演示 SFC（源码在构建期自动读取并高亮）
    *.stories.ts                   # Storybook 11 用例
    *.test.ts                      # 可选单元测试

src/
  content/guide/*.md               # 独立「使用指南」章节（frontmatter 控制 group/order/slug）
  components/                      # 文档站壳层组件（SiteSearch ⌘K、ThemeCustomizerDrawer、DemoBlock 等）
  utils/                           # Markdown 解析、Shiki 高亮、组件/指南索引、demo 注册表
  pages/
    (site)/                        # 文档站主路由组（layout.vue + index.vue + guide/* + components/*）
    minimal-button.vue             # 0 B JS 严格基准验证页（禁止引入任何交互脚本）
    minimal-pagination.vue         # 单交互组件按需产物体积验证页
```

---

## 3. Vue Static Template 编写红线

修改任何 `.vue` 文件前，优先遵守 `.agents/skills/vue-static-template/SKILL.md` 与以下实测规范：

1. **脚本块**：有脚本时必须写 `<script setup lang="ts">`，纯静态组件可省略脚本块；使用 Vue 3.5 `defineProps<...>()` 解构默认值，**禁止 `withDefaults()`、Options API、顶层 `await`、JSX/TSX**。
2. **样式块**：只写原生 CSS（`<style>` / `<style scoped>`），支持现代 CSS 嵌套、`:has()`、`color-mix()` 与相对路径 `@import`；**禁止 CSS 预处理器与原子化 CSS 框架**。
3. **指令唯一短写**：属性只用 `:attr` / `v-bind="obj"`，事件只用 `@event="handler"` 或 `@event="handler(args)"`（修饰符仅 `.prevent` / `.stop` / `.once`），插槽只用 `#name`；**禁止 `v-bind:`、`v-on:`、`v-slot:`、模板内联赋值与匿名箭头函数**。
4. **零 VDOM 运行时边界**：仅按需使用 `ref`、`computed`、`watch`、`watchEffect`、`useTemplateRef`、`useId`、`definePageMeta`；**禁止 `reactive`、`shallowRef`、`toRefs`、`onMounted` 等生命周期、自定义指令以及 `<Teleport>` / `<Transition>` / `<KeepAlive>` / `<component :is>`**。
5. **自举实测避坑清单**：
   - `definePageMeta({ description })` 等字段必须是**静态字符串字面量**，禁止拼接动态表达式（否则触发 `[INVALID_PAGE_META]`）。
   - 静态模板表达式不可直接调用 `<script setup>` 内定义的本地辅助函数，应先在 `<script setup>` 预计算为常量（否则触发 `[STATIC_EVAL_ERROR]`）。
   - 自定义组件上**避免使用 `v-model="val"` 语法糖**（`0.4.3` 下会静默丢弃绑定，详见 `DOGFOODING_REPORT.md` `[V043-02]`），请统一显式书写 `:model-value="val"` + `@update:modelValue` / `@change`。
   - 优先利用原生 HTML / CSS 能力保持组件 **0 B JS**（如 `<details name="...">` 原生手风琴、`<dialog>` + Top Layer、Popover API、`input[type=radio/checkbox]`、`LuConfigProvider` CSS 变量穿透）。

---

## 4. 组件库与文档站设计约定

- **单文件行数红线**：`src/` 与 `packages/lulu/src/` 下任意源码文件不得超过 **400 行**；超限时按职责拆分工具函数、样式或子组件。
- **文档自举优先**：文档站所有布局、导航、搜索、抽屉、标签、分割线、面包屑、代码块均须优先使用本组件库自身组件；若缺少通用能力，先沉淀到 `packages/lulu/src/components/` 再回灌文档站。
- **按需引入示例规范**：组件 `index.md` 中的「按需引入」代码块必须使用标准 HTML/Vue SFC 书写格式，导入路径统一使用包名 `lulu-for-vuestatic/LuXxx.vue`。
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
pnpm test                 # node:test + tsx：全量工具单测 + 39 组件/6 指南 Markdown 完整性校验
pnpm run lint             # ESLint（强制短写指令/无 any/无未使用变量）+ vue-tsc --noEmit
pnpm run build            # 全站静态构建至 dist/（验证 50 页与产物体积）
pnpm run storybook        # 启动 Storybook 11 组件交互测试
```

### 每次升级 `vite-plugin-vue-static` 或重大改动后的标准审查流

1. **同步技能与依赖**：核对 `vite-plugin-vue-static` 版本与 `.agents/skills/vue-static-template/SKILL.md` 是否同步更新。
2. **单测与类型检查**：运行 `pnpm test` 与 `pnpm run lint`，确认 0 报错。
3. **产物深度审查（`pnpm run build`）**：
   - 验证 `dist/minimal-button.html` 严格包含 **0 个外部 `<script>` 标签**（0 B JS 底线）；
   - 检查 `dist/assets/js/components/` 是否存在纯静态组件泄漏 JS 或 SHA-256 字节完全一致的重复脚本变体；
   - 检查 `dist/assets/js/vendor/` 无业务模块重复打包，检查 102+ 份组件 CSS 无残留 `:deep(` 或断链；
   - 检查 `src/` 与 `packages/lulu/src/` 无超过 400 行的源码文件。
4. **真实浏览器回归**：
   - 桌面端（`1440×900`）与移动端（`390×844`）抽检核心路由（首页、指南、组件文档、交互 demo），核验控制台 **0 Error**、无横向溢出、交互（三态主题、⌘K 搜索、调色盘、分段器、分页表格、移动端抽屉）正常。
5. **沉淀记录**：
   - 若复测通过或发现上游编译器新缺陷，将复现输入、编译产物、根因与修复建议记录至 `DOGFOODING_REPORT.md`，并同步更新 `TODO.md`。
