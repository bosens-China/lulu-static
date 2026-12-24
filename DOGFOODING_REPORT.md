# LuLu Static（`@vue-static-template/lulu`）自举与 `vite-plugin-vue-static` 产物审查报告（`0.4.3` → `0.20.0`）

> 验证环境：`vite-plugin-vue-static@0.4.3` + `@vue-static-template/core@0.4.3` + Vite 8 + Rolldown（零原子化 CSS 框架，39 个 LuLu Edge 组件全部按文件夹组织并由 `index.md` 驱动文档自举，外加 6 篇独立使用指南，共 50 个静态 HTML 页面）。

---

## 一、`0.4.2` 遗留问题与核心重构在 `0.4.3` 中的复测结论（全部修复，CSS 零回归）

本次升级至 **`0.4.3`** 后，实测全量 `vite build` 产物与真实浏览器交互，结果如下：

| 编号 | 历史问题 / 本次上游改动 | 0.4.3 状态 | 验证证据 |
| :--- | :--- | :--- | :--- |
| `V042-01` | 含冒号的 `defineEmits` 事件名（如 `'update:modelValue'`）生成非法解构与标签语句 | **已修复** | 已在 `LuSegmented.vue` 恢复 `'update:modelValue'` 并在 `segmented-basic.vue` 绑定 `@update:modelValue="onPeriodChange"`；产物正确生成 `onUpdateModelValue` 参数与回调调用（同时兼容 `@update:model-value` kebab 写法），浏览器实测点击「月」实时更新为 `month` |
| `V041-05` | 静态剪枝后的组件变体仍残留无写操作的 `ref` 与 `watch`（`lu-table-56164554.js`） | **已修复** | `dist/assets/js/components/` 中 `lu-table-56164554.js`（885 B）、`loading-empty.js` 与静态 `data-demos-9556476e.js` 全部彻底消失，组件 JS 总数从 **74 → 71**，静态表格分支严格达成 **0 B JS** |
| 核心重构 | PostCSS + `css-select` 作用域 CSS、AST 作用域分析、`oxc-resolver` 与 `SiteCompileSession` | **无回归** | 102 份组件 CSS 产物总字节数与 `0.4.2` 完全一致（`133,982 B`），无残留 `:deep(`、无断链引用、全站桌面端与移动端浏览器控制台 **0 Error / 0 Warning** |

---

## 二、`0.4.3` 新发现问题与优化建议

### 1. `[V043-01]`（中 · 跨页产物去重）：单页内预哈希组件脚本未剥离哈希后缀，导致字节完全相同的组件 JS 重复输出并沿依赖链级联分裂

- **复现现象**：全站构建后扫描 `dist/assets/js/components/` 的 SHA-256 校验和，发现两份 **字节 100% 相同** 的文件：
  - `assets/js/components/lu-drawer.js`（928 B，SHA-256 前缀 `b038b5944813`，被 49 个页面复用）
  - `assets/js/components/lu-drawer-a8eef65f.js`（928 B，SHA-256 前缀 `b038b5944813`，仅被 `components/lu-drawer.html` 引用）
- **级联放大效应**：由于 `lu-drawer-a8eef65f.js` 未能合并回主文件名 `lu-drawer.js`，导致整条上游导入链都被迫多生成一份几乎完全一致的副本（仅 `import` 路径一行不同）：
  1. `lu-drawer-a8eef65f.js`（928 B，与 `lu-drawer.js` 字节一致）
  2. `theme-customizer-drawer-03c640dd.js`（7.35 KB，与 `theme-customizer-drawer.js` 仅差 `import { initLuDrawer } from "./lu-drawer-a8eef65f.js"`）
  3. `components-layout-36189bd5.js`（与 `components-layout.js` 仅差上述导入路径）
  4. `site-layout-96f418d3.js`（与 `site-layout-42b44899.js` 仅差上述两处导入路径）
- **根因定位**：
  - 当单页（如 `components/lu-drawer.html`）同时存在同一组件的多个剪枝变体（有页脚 / 无页脚）时，`@vue-static-template/core` 会为单页内第二个变体预先加上内容哈希 `lu-drawer-a8eef65f.js`。
  - 在 `packages/vite-plugin/src/assets/helpers/component-variants.ts` 中，开发模式函数 `resolveDevComponentScriptVariants`（约第 178 行）正确剥离了尾部哈希：`script.fileName.replace(/-[0-9a-f]{8}(?:-\d+)?\.js$/, '.js')`；但构建期函数 `resolvePageComponentVariants`（约第 126 行）直接记录了 `origBaseByIdx.set(idx, script.fileName)` 而未剥离尾部哈希，导致 `allocateVariantFileName` 在 `lu-drawer-a8eef65f.js` 命名空间下查找，永远无法命中已注册的 `lu-drawer.js`。
- **上游修复建议**：
  - 在 `resolvePageComponentVariants` 收集 `origBaseByIdx` 时统一复用剥离正则 `script.fileName.replace(/-[0-9a-f]{8}(?:-\d+)?\.js$/, '.js')`，即可一次性消除上述全部 4 份冗余产物与跨页缓存失效。

### 2. `[V043-02]`（中 · 模板编译诊断）：自定义组件标签使用 `v-model="val"` 时静默丢弃且无任何编译告警

- **复现输入**：
  ```vue
  <script setup lang="ts">
  import { ref } from 'vue'
  import TestSegmented from './TestSegmented.vue'
  const val = ref('a')
  </script>
  <template>
    <TestSegmented v-model="val" />
  </template>
  ```
- **实际编译产物**：
  ```js
  import { initTestSegmented } from '../components/test-segmented.js'
  initTestSegmented(document.querySelector('[data-c="test-segmented-1"]'))
  ```
  - 编译期 **0 报错、0 警告**，但 `v-model="val"` 既未展开为 `:modelValue="val"` + `@update:modelValue`，反而连同父组件中的 `val` 变量一起被静默擦除，极易造成隐蔽的双向绑定失效 Bug。
- **本站规避**：在文档与 `AGENTS.md` 中约定自定义组件统一显式书写 `:model-value` + `@update:modelValue` / `@change`。
- **上游修复建议**：
  - 方案 A（推荐）：既然 `0.4.3` 已完整支持 `'update:modelValue'`，可在自定义组件渲染阶段将 `v-model="x"`（及 `v-model:foo="x"`）直接脱糖为 `:modelValue="x"` + `@update:modelValue` 赋值回调；
  - 方案 B（若暂不支持）：在 `validate-template.ts` 中对自定义组件上的 `v-model` 抛出明确的 `VueStaticCompileError`，避免静默吞掉绑定。

### 3. `[V043-03]`（低 · 构建耗时观察）：全站构建时间较 `0.4.2` 上升约 33%

- **对比数据**（同机 50 页全量 `vite build`）：
  - `0.4.2`：`43.27s`（`buildStart`: `40.3s` / `generateBundle`: `2.5s`）
  - `0.4.3`：`57.55s`（`buildStart`: `54.7s` / `generateBundle`: `2.3s`）
- **分析与建议**：`0.4.3` 将作用域 CSS 重写与匹配切换为标准 PostCSS + `css-select` 管线后稳定性大幅提升，但全站 50 页重复编译公共壳层组件（`SiteLayout`、`LuButton`、`LuIcon` 等）会重复触发 PostCSS 解析；建议后续在 `SiteCompileSession` 内按 `(filePath, scopeAttr)` 缓存组件 CSS 转换结果，可显著降低大型文档站构建耗时。

---

## 三、`0.4.3` 全量 39 组件按需与产物体积核验

### 1. 纯静态组件与剪枝分支 0 B JS 核验

以下组件及静态分支在 `dist/assets/js/components/` 中均 **严格产出 0 B JS**：
- 纯静态组件：`LuButton`、`LuIcon`、`LuTag`、`LuKbd`、`LuAvatar`、`LuBadge`、`LuDivider`、`LuCard`、`LuSpace`、`LuLayout`、`LuScrollbar`、`LuConfigProvider`、`LuFormItem`、`LuBreadcrumb`、`LuEmpty`、`LuAlert`、`LuLoading`、`LuProgress`、`LuCollapse`、`LuInput`、`LuTextarea`、`LuCheckbox`、`LuRadio`、`LuTips`
- **新增 0 B 剪枝通过**：`LuTable`（`pagination="false"` 静态表格与骨架屏/空态变体 `loading-empty.vue` 现已彻底剪枝为 0 B JS）
- Vendor 共享块：`reactivity-DHyInRzV.js`（`1.6 KB` / gzip `0.75 KB`）、`theme-CGm9OAeX.js`（`174 B` / gzip `136 B`），无重复打包。

### 2. 实测页面产物体积（Raw / Gzip · 含完整递归 ES 模块树）

| 页面路径 | HTML | CSS（Raw / Gzip · 文件数） | JS（Raw / Gzip · 文件数） | 说明 |
| :--- | ---: | ---: | ---: | :--- |
| `minimal-button.html` | 5.6 KB | 4.3 / 1.3 KB（3） | **0.0 / 0.0 KB（0）** | 严格零 JS 按需验证页 |
| `minimal-pagination.html` | 5.5 KB | 2.5 / 0.9 KB（3） | **5.3 / 1.7 KB（2）** | 单交互组件按需验证页 |
| `index.html` | 82.4 KB | 44.1 / 13.2 KB（22） | 53.3 / 17.4 KB（14） | 首页（全站壳层 + 品牌概览） |
| `guide/index.html` | 88.8 KB | 35.3 / 10.0 KB（17） | 45.5 / 14.6 KB（12） | 独立使用指南首页 |
| `guide/custom-theme.html` | 101.0 KB | 35.3 / 10.0 KB（17） | 45.5 / 14.6 KB（12） | 新增「定制主题」指南页 |
| `components/index.html` | 159.9 KB | 53.5 / 13.7 KB（20） | 49.5 / 15.5 KB（12） | 39 组件（7 分类）总览目录页 |
| `components/lu-button.html` | 152.4 KB | 43.6 / 12.3 KB（22） | 51.1 / 16.5 KB（13） | 纯静态组件文档页（组件自身 0 B JS） |
| `components/lu-divider.html` | 122.8 KB | 39.9 / 11.2 KB（19） | 50.1 / 16.4 KB（13） | 纯静态分割线文档页（组件自身 0 B JS） |
| `components/lu-drawer.html` | 125.6 KB | 39.8 / 11.2 KB（19） | 52.4 / 17.5 KB（16） | 存在 `[V043-01]` 冗余变体（修复后可减约 4 文件） |
| `components/lu-popover.html` | 140.7 KB | 47.4 / 13.3 KB（22） | 56.4 / 18.7 KB（17） | 原生 Top Layer 气泡卡片与 Popconfirm |
| `components/lu-segmented.html` | 144.9 KB | 41.8 / 11.8 KB（20） | 61.3 / 19.6 KB（18） | 已恢复 `@update:modelValue` 实测通过 |
| `components/lu-table.html` | 155.3 KB | 44.4 / 12.3 KB（20） | 57.7 / 18.8 KB（16） | 静态表 0 B JS + 分页表交互正常 |
| `components/lu-form.html` | 140.0 KB | 46.4 / 13.4 KB（22） | 64.0 / 21.1 KB（17） | 全量原生校验表单交互 |

---

## 四、`vite-plugin-vue-static@0.6.1` 升级验证与新发现问题

> 验证环境：`vite-plugin-vue-static@0.6.1` + `@vue-static-template/core@0.6.1` + Vite 8.4.4（Rolldown），全站 50 页静态构建。

### 1. `0.6.1` 能力验证与历史问题复测结论

| 编号 / 特性 | 0.6.1 状态 | 验证证据 |
| :--- | :--- | :--- |
| `[V043-01]` 跨页重复组件 JS | **已修复** | `dist/assets/js/components/` SHA-256 去重扫描为 **0 份重复文件** |
| `[V043-02]` 自定义组件 `v-model` / `v-model:arg` | **已支持** | `LuTab`、`LuSegmented`、`LuSwitch`、`LuSelect`、`LuRange`、`LuPagination` 均已启用标准 `v-model` 双向绑定，浮层组件同步支持 `v-model:open`；编译器仅对传递响应式 prop 的实例按需生成 `__prop_*` 与 `update()`，静态传参保持零额外同步开销 |
| `[V043-03]` 全站构建耗时 | **大幅优化** | 50 页全量 `vite build` 耗时由 `57.55s`（`0.4.3`）降至 **`~20s`**（提速约 65%） |
| 共享外部 CSS 副作用导入 | **验证通过** | 组件页与指南页改用 `import '@/styles/prose.css'`，自动去重输出单份 `dist/assets/css/shared/prose.css`（`7.41 KB` raw / `1.60 KB` gzip），**0 B JS** |
| 静态 `<slot :name>` 与列级作用域插槽 | **验证通过** | `LuTab` 升级为 `v-for` + `<slot :name="item.key"><slot :name="\`panel\${idx + 1}\`" /></slot>`，支持无限数量页签并同时兼容 `#panel1..N`（首页与演示均正常渲染）；`LuTable` 新增 `#cell-<key>` 作用域插槽（在分页表中渲染 `<LuTag>` 生效，同时 `pagination="false"` 静态表保持 **0 B JS**） |
| 跨文件 `defineProps` 类型解析 | **验证通过** | 表单与分页等组件直接从 `../../types` 导入 `LuSize` 用于 `defineProps`，`vue-tsc`、静态组件 0 B JS 剪枝与全站构建全部通过 |
| 依赖纯净度（Peer Dependencies） | **验证通过** | 移除内置 `shiki` / `markdown-it` 依赖后，`pnpm install` 与 `pnpm peers check` 达成 **0 peer warnings** |

### 2. `[V061-01]`（高 · `<script setup>` 静态剪枝）：非传递性依赖闭包导致被另一保留 `const` 引用的前置 `const` 被误删

- **影响范围**：全站升级 `0.6.1` 后首次对 `dist/assets/js/**/*.js` 执行 `no-undef` 静态扫描时命中两处运行时 `ReferenceError`：
  1. `dist/assets/js/components/lu-pagination.js:12` — `'safePageSize' is not defined`（`totalPages` 引用了 `safePageSize`，但 `safePageSize` 被剪枝）
  2. `dist/assets/js/components/lu-tab*.js:16`（全部 3 个变体，含首页 `index.html`）— `'initialKey' is not defined`（`preferredIndex` 引用了 `initialKey`，但 `initialKey` 被剪枝）
- **最小复现输入**：
  ```vue
  <script setup lang="ts">
  import { ref } from 'vue'
  const { total = 120, pageSize = 10, currentPage = 1 } = defineProps<{
    total?: number
    pageSize?: number
    currentPage?: number
  }>()
  const safeTotal = Number.isFinite(total) ? Math.max(0, Math.floor(total)) : 0
  const safePageSize = Number.isFinite(pageSize) ? Math.max(1, Math.floor(pageSize)) : 10
  const totalPages = Math.max(1, Math.ceil(safeTotal / safePageSize))
  const page = ref(Math.min(currentPage, totalPages))
  </script>
  ```
- **实际编译产物（问题片段）**：
  ```js
  const safeTotal = Number.isFinite(total) ? Math.max(0, Math.floor(total)) : 0;
  // safePageSize 声明被剪枝删除！
  const totalPages = Math.max(1, Math.ceil(safeTotal / safePageSize)); // ReferenceError!
  ```
- **根因定位**：
  - `@vue-static-template/core@0.6.1` 收集运行时需保留的 `<script setup>` 绑定时，仅将直接被 `ref` / `computed` / `watch` / 事件函数引用的顶层 `const` 标记为存活（如 `totalPages`、`preferredIndex`），未对已保留 `const` 的初始化表达式继续做**传递闭包（fixed-point traversal）**，因此仅被另一保留 `const` 引用的上游 `const`（`safePageSize`、`initialKey`）被误判为死代码并删除。
- **本站规避与修复**：
  - 在 `LuPagination.vue` 中内联分母表达式消除 `safePageSize` 中间常量；在 `LuTab.vue` 中将初始化索引逻辑收敛到 `resolveActiveIndex(key)` 辅助函数消除 `initialKey -> preferredIndex` 链式常量；全量 `dist/assets/js/**/*.js` 复扫已达成 **0 未定义标识符**。
- **上游修复建议**：
  - 在核心编译器的 runtime binding retention 阶段，对所有已标记保留的顶层 `const`/`let`/`function` 节点执行工作队列（worklist）传递闭包展开：每当保留一个声明节点时，将其初始化器 / 函数体中引用的同作用域标识符加入待保留集合，直至收敛不动点，避免任何 `const A -> const B -> ref/watch` 链断裂。

---

## 五、`vite-plugin-vue-static@0.6.2` 升级闭环复测

> 验证环境：`vite-plugin-vue-static@0.6.2` + `@vue-static-template/core@0.6.2` + Vite 8.4.4（Rolldown），全站 50 页静态构建。

- **`[V061-01]` 已修复闭环**：上游 commit `0da0119`（`fix(core): transitively retain prop-derived consts and scan dynamic render functions`）已补齐 prop 派生链式 `const` 的传递闭包保留与动态渲染函数扫描；升级 `0.6.2` 后全站 50 页构建、全量 `dist/assets/js/**/*.js` 静态 `no-undef` 扫描与 8 维产物审计均 0 异常通过。

---

## 六、`vite-plugin-vue-static@0.11.0` 升级与全量产物审查

> 验证环境：`vite-plugin-vue-static@0.11.0` + `@vue-static-template/core@0.11.0` + Vite `8.4.4`（Rolldown / Oxc `0.163`），全站 51 个静态 HTML 页面（含 7 篇指南、39 个组件文档、总览/首页/404 与 2 个最小基准页）。

| 核验维度 | `0.11.0` 实测结果 | 说明 |
| :--- | :--- | :--- |
| 构建耗时 | **`6.66s`**（`buildStart: 5.8s`） | 较 `0.4.3`（`57.55s`）提速 88%，较 `0.6.1`（`~20s`）再提速约 67% |
| 生产 CSS 合并（`build.cssCodeSplit: true`） | 全站 **46 份** CSS，每页严格 **2 个 `<link>`** | `common-719c7517.css` + 页面/批量共享 `pages/*.css`（指南页共享 `pages/shared.css`），单页请求数由 17～22 降至 2 |
| 业务 JS 可读命名与去重 | **0 份**重复文件，组件变体零十六进制哈希 | `dist/assets/js/components/` 共 92 份，多变体统一采用 `lu-tab-2.js` / `lu-drawer-3.js` 等确定性命名 |
| 0 B JS 底线与静态剪枝 | **通过** | `dist/minimal-button.html` 外部 `<script>` 为 `0`；22 个纯静态组件在 `dist/assets/js/components/` 均产出 `0 B JS` |
| Vendor 与裸副作用检测 | **0 告警**，仅 1 份 `reactivity-BcIh489p.js` | 无构建期依赖（`shiki` / `markdown-it`）泄漏进客户端 |
| 链接、锚点与 CSS 卫生 | **全部为 0** | 0 断链、0 坏锚点、0 孤立资源、0 残留 `:deep(`、0 未解析 `@import` |
| 视觉抽检（桌面 1440px / H5 520px） | **通过** | 首页、`LuTable` 与 H5 `LuButton` 样式及属性卡片渲染完整，无横向溢出 |

---

## 七、`vite-plugin-vue-static@0.15.0` 升级验证与新观察

> 验证环境：`vite-plugin-vue-static@0.15.0` + `@vue-static-template/core@0.15.0` + `@vue-static-template/eslint-plugin@0.15.0` + Vite `8.4.4`（Rolldown），全站 67 个静态 HTML 页面（54 个组件文档 + 8 篇指南 + 总览/首页/404 与 2 个最小基准页）。

### 1. 升级验证结论

| 核验维度 | `0.15.0` 实测结果 | 说明 |
| :--- | :--- | :--- |
| 构建耗时 | **`3.83s`**（`buildStart: 3.4s`） | 67 页全量构建较 `0.11.0`（51 页 `6.66s`）再提速约 42% |
| 多布局公共 CSS 分组 | 自动产出 `common-e15ef2d4.css` + `common-2-6dfce838.css` | 独立无布局基准页不再截断主站点布局的公共 CSS 前缀 |
| 官方检查与体检 CLI | `vue-static check --full` **0 Error / 0 Warning** | 276 文件、67 路由全部通过；`vue-static inspect` 报告 170 个组件实例分布为 `131 static / 15 erased / 23 runtime` |
| 官方 ESLint 插件接入 | `@vue-static-template/eslint-plugin@0.15.0` **0 告警** | 与 `eslint-plugin-vue` 协同工作，启用 `vue-static/valid-sfc` 与 `vue-static/no-external-compile-macro` |
| 路由与目录生态对齐 | **已落地** | 文档站布局与页面迁移至 `usePage()` / `href()` / `definePaths()` 与 `.vue-static/**/*.d.ts`；`LuToc` 原生兼容 `usePage().headings`（`PageHeading`）及 `minDepth` / `maxDepth` |
| 8 维 `dist/` 审计 + 浏览器回归 | **全部通过** | `dist/minimal-button.html` 外部 `<script>` 为 `0`、0 重复文件、0 孤立资源、0 断链、0 残留 `:deep(`；桌面 `1440×900` 与移动 `390×844` 均 0 控制台报错、0 横向溢出 |

### 2. 上游实测观察（供上游持续演进参考）

1. **`strictStatic` 对 `index.html` 壳层内联脚本的判定与 `check --full` 不一致**：
   - 在 `vite.config.ts` 开启 `strictStatic: ['minimal-button']` 时，`pnpm exec vue-static check --full` 报告 0 错误通过，但 `vite build` 会因 `index.html` `<head>` 中的主题防闪烁内联 `<script>` 抛出 `[STRICT_STATIC_VIOLATION]`（即便 `minimal-button.html` 实际为 `0 B` 编译 JS 与零共享运行时）。建议后续允许 `strictStatic` 区分「组件/页面编译出的客户端 JS」与「`index.html` 壳层手写内联脚本」，并让 `check --full` 与 `vite build` 行为保持一致。
2. **动态 keyed `v-for` 的 `__reconcileKeyed` 辅助函数按文件内联体积较大**：
   - 为 `LuPagination` 与 `LuTable` 的动态页码按钮补上 `:key="item.key"` 后，每个组件产物都内联了约 140 行 LIS 键值复用器，使 `lu-pagination.js` 从 `5.17 KB` 涨至 `11.55 KB`（并触发 `Large client-side inline data` 重复变体提示）。对于不含输入态的非可编辑按钮列表，保持无 `:key` 体积优势显著；若上游未来将 `__reconcileKeyed` 抽离为按需共享的轻量 helper chunk，多组件使用 keyed `v-for` 时的总包体会更理想。

---

## 八、`vite-plugin-vue-static@0.16.0` 闭环复测结论（全部修复）

> 验证环境：`vite-plugin-vue-static@0.16.0` + `@vue-static-template/core@0.16.0` + `@vue-static-template/eslint-plugin@0.16.0` + Vite `8.4.4`（Rolldown），全站 67 个静态 HTML 页面。

| 编号 / 观察项 | `0.16.0` 状态 | 验证证据 |
| :--- | :--- | :--- |
| `strictStatic` 忽略 `index.html` 壳层内联脚本并与 `check --full` 口径一致 | **已修复** | 已在 `vite.config.ts` 正式开启 `strictStatic: ['minimal-button']`，`pnpm run check` 与 `pnpm run build` 均 0 报错通过，反向测试 `minimal-pagination` 准确报 `STRICT_STATIC_VIOLATION` |
| keyed `v-for` 抽离共享 runtime 并修复 `<template v-for :key>` 根 `v-if/v-else` 代码生成 | **已修复** | 在 `LuPagination.vue` / `LuTable.vue` 开启 `:key="item.key"` 实测通过：产物抽离共享 `assets/js/vendor/dom-[hash].js`（`2.51 KB` raw / `1.26 KB` gzip），无重复初始化创建，全站 `dist/assets/js/**/*.js` `no-undef` 扫描 **0 错误**，真实浏览器跨省略号连点翻页 **0 报错 / 0 重影**；因页码按钮无输入状态，且为保持 `peerDependencies: >=0.7.0 <1.0.0` 向后兼容与 `minimal-pagination` 极致体积（`5.17 KB`，不引入 `dom.js`），组件源码最终保持无 `:key` |
| `vue-static inspect` 必填 Props 纯静态组件误判与 `[UNSAFE_REF_USAGE]` 缺失定位 | **已修复** | `inspect` 汇总为 `170 components (132 static / 15 erased / 23 runtime, unknownComponents: 0)`，`LuCompare.vue` 正确归为 `static`，`src/pages/(site)/components/index.vue:75` 精准输出行号与变量名 `activeCategory` |
| `@vue/reactivity` `peerDependencies` 对齐 | **已修复** | 线上 `0.16.0` 安装后 `pnpm run lint`（`eslint . && vue-tsc --noEmit`）0 报错通过 |

---

## 九、`vite-plugin-vue-static@0.20.0` 升级与工程链切换验证

> 验证环境：`vite-plugin-vue-static@0.20.0` + `@vue-static-template/core@0.20.0` + TypeScript `7.1.2` + Oxlint `1.99+` + Vite `8.4.4`（Rolldown），`@vue-static-template/lulu` 已正式发布至 npm（`v0.7.0`+）。

| 核验项 | `0.20.0` 状态 | 验证证据 |
| :--- | :--- | :--- |
| `0.16.0` `LuButton` 响应式 `:icon` 漏导入 `resolveIconMeta` 缺陷 | **已修复** | `packages/lulu/src/components/button/LuButton.test.ts` 已解除 `{ todo }` 标记并实测通过，动态 `:icon` 编译产物正确导入 `resolveIconMeta`，静态 `:icon` 保持 `0 B JS` |
| TypeScript 7.1 Content Mapper 类型检查 | **已切换** | 移除 `vue-tsc`，`tsconfig.json` 配置 `contentMappers: [{ "package": "vite-plugin-vue-static" }]`；冷启动清空 `.vue-static` 后运行 `tsc --noEmit --runExternalCode` 达成 **0 错误** |
| Oxlint + `vite-plugin-vue-static/oxlint` 替换 ESLint | **已切换** | 移除 ESLint 及 `@vue-static-template/eslint-plugin`，启用 `.oxlintrc.json` 与 `vue-static/no-external-compile-macro` 规则；`oxlint .` 全量 284 文件 **0 Warning / 0 Error** |
| 全站校验与构建门禁 | **全部通过** | `vue-static check --full`（282 文件、64 路由）**0 Error**；`pnpm test` 74/74 全绿；`vite build` 耗时 `~4.2s`，`dist/minimal-button.html` 保持 **0 个外部 `<script>` 标签** |
