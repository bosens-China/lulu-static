# `lulu-for-vuestatic` 现代 UI 组件库对标调研与架构演进报告

> 调研对象：**shadcn-vue / Reka UI**（Headless 原语派）、**Nuxt UI v3/v4** & **Naive UI**（现代 Vue 融合派）、**Element Plus** / **Ant Design Vue** / **Arco Design Vue** / **PrimeVue**（企业级全能派）。
>
> 基线版本：`lulu-for-vuestatic` 当前共 **33 个组件**，运行于 `vite-plugin-vue-static@0.4.1`，坚持「零 VDOM、零原子化 CSS 依赖、静态组件严格 0 B JS、原生 HTML 能力优先」的差异化定位。

---

## 一、现状盘点：33 个组件分布与自举情况

### 1.1 当前 33 个组件矩阵

| 分类 | 当前组件（数量） | 观察与问题 |
| :--- | :--- | :--- |
| **基础**（8） | `LuButton`、`LuIcon`、`LuTag`、`LuKbd`、`LuLoading`、`LuProgress`、`LuConfigProvider` | `LuLoading` / `LuProgress` 在主流库中属于「反馈」；`LuConfigProvider` 属于「全局配置/工具」 |
| **布局**（6） | `LuLayout`、`LuSpace`、`LuScrollbar`、`LuCard`、`LuCollapse`、`LuBreadcrumb` | `LuBreadcrumb` 属于「导航」；`LuCollapse` 在多数组件库归入「数据展示」 |
| **表单**（8） | `LuInput`、`LuTextarea`、`LuSelect`、`LuCheckbox`、`LuRadio`、`LuSwitch`、`LuRange`、`LuForm` | 缺 `CheckboxGroup` / `RadioGroup`、`FormItem` 与 `Segmented` |
| **交互**（5） | `LuTab`、`LuDialog`、`LuDrawer`、`LuDrop`、`LuCommand` | `LuTab` 偏「导航」；缺通用 `Popover` / `Popconfirm` |
| **反馈**（4） | `LuAlert`、`LuLightTip`、`LuTips`、`LuEmpty` | 缺 `Skeleton`（骨架屏）；`LuLightTip` / `LuTips` 命名偏 LuLu 历史习惯 |
| **数据**（3） | `LuTable`、`LuPagination`、`LuCodeBlock` | `LuPagination` 偏「导航/数据」；缺 `Avatar`、`Badge`、`Descriptions` |

### 1.2 四大新增组件在文档站中的自举核查

| 新增组件 | 文档站是否已自举 | 实际使用位置与待补全点 |
| :--- | :---: | :--- |
| `LuConfigProvider` | **已使用** | 整站外壳（`src/pages/(site)/layout.vue`）已由其包裹，提供全局主题与变量级联 |
| `LuLayout` | **部分使用** | 组件文档区的「侧边栏 + 正文」已自举；全站最外层的「顶栏 + 主区 + 页脚」目前仍为手写 CSS，可进一步收口 |
| `LuScrollbar` | **已使用** | 组件侧边栏导航已直接套用 `<LuScrollbar size="thin">`；`html, body` 已复用同源 `--ui-scrollbar-*` 令牌 |
| `LuSpace` | **尚未自举** | 目前仅在组件演示 Demo 中出现；顶栏操作区、首页按钮组、抽屉底部按钮、卡片操作条仍采用手写 `flex + gap`，建议在下一轮统一替换 |

---

## 二、主流现代 UI 库横向对标

| 维度 | shadcn-vue / Reka UI | Nuxt UI (v3/v4) | Naive UI | Element Plus / AntD Vue / Arco | **lulu-for-vuestatic（本库）** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **设计哲学** | Headless 原语 + 源码拷贝 | Reka UI 底座 + 语义化单组件封装 | 全 TS 强类型 + 轻量现代审美 | 企业中后台开箱即用 | **原生 HTML 优先 + 编译期零 VDOM / 0 B JS** |
| **组件形态** | 高度拆分的复合子组件（5~7 层标签） | **双层友好**：简单用 props，复杂切 slots | Props 驱动为主，配置项极细 | 单组件 + 少量 Group/Item 子组件 | **双层友好**（推荐进一步向 Nuxt UI 靠拢） |
| **主题方案** | CSS 变量 + Tailwind v4（中性黑标杆） | `app.config.ts` + CSS 变量 | `<n-config-provider>` JS 令牌对象 | CSS 变量 + `ConfigProvider` | **0 B JS `LuConfigProvider` + 原生 `--ui-*` 级联** |
| **浮层实现** | JS FloatingUI + Portal + FocusTrap | Reka UI 浮层原语 | Vue Teleport + 定位库 | Popper.js / FloatingUI | 原生 `<dialog>` + 轻量定位（**强烈建议拥抱原生 Popover API + CSS Anchor**） |
| **运行时代价** | 中（需 Vue VDOM + Reka 运行时） | 中 | 中高 | 高 | **极低（静态组件 0 B JS，交互组件单文件 1~5 KB）** |

> **核心差异化结论**：不要照搬 Element Plus 的「重运行时大而全」，也不要照搬 Radix/shadcn 的「写一个下拉菜单套 6 层标签」。`lulu-for-vuestatic` 最锋利的护城河是 **「现代浏览器原生能力（`<dialog>` / `<details name>` / `popover` / CSS `:has()` / `@starting-style`） + Nuxt UI 风格的简洁单组件 API + shadcn 级的中性极简视觉」**。

---

## 三、现有组件：合并、拆分、重命名与调整建议

### 3.1 是否需要合并的组件分析

| 组合 | 现代 UI 库主流做法 | 建议结论 | 理由与落地方式 |
| :--- | :--- | :--- | :--- |
| **`LuInput` + `LuTextarea`** | Element Plus / Naive UI 合并为 `Input type="textarea"`；AntD / shadcn / Nuxt UI 保持独立 | **保持独立，但统一 API 契约** | 在零 VDOM 按需编译下，拆分能保证单行输入框的 CSS/HTML 体积最小；两者应统一 `size`、`status`、`clearable`、`showCount`、`maxlength` 与 `v-model` 契约 |
| **`LuDialog` + `LuDrawer`** | 几乎所有现代库均独立（`Modal/Dialog` vs `Drawer/Sheet/Slideover`） | **保持独立，共享底层契约** | 交互心智与移动端行为不同；目前两者 props/slots 已高度对齐，下一步增加命令式调用（如 `confirmDialog()`）即可 |
| **`LuAlert` + `LuLightTip`** | 全部独立（静态内嵌 `Alert` vs 瞬时悬浮 `Toast/Message`） | **保持独立** | `LuAlert` 是 0 B JS 文档流提示，`LuLightTip` 是动态全局消息；二者职责不重叠 |
| **`LuTips` + `LuDrop`** | 普遍拆为三层：`Tooltip`（纯文字提示）、`Popover`（富内容气泡）、`DropdownMenu`（命令菜单） | **不合并，补齐中间层 `LuPopover`** | `LuTips` 保持纯 CSS 0 B JS 轻量优势；`LuDrop` 专注操作菜单；新增基于原生 `popover="auto"` 的 `LuPopover`（兼任 `Popconfirm` 气泡确认） |
| **`LuLoading` + `LuProgress`** | 均独立（不确定态 Spinner vs 确定态进度条） | **保持独立，改归入「反馈」** | 二者语义清晰，仅需调整文档分类归属 |
| **`LuCheckbox` / `LuRadio` 的组模式** | Element / AntD / Naive / Arco 均有独立 Group；Nuxt UI 支持 `:items` 驱动 | **增强现有组件或新增轻量 Group** | 当前单选/复选在多选项场景下需要手写 `name` 与数组状态。建议优先在 `LuRadio` / `LuCheckbox` 上支持 `options` 模式或补充 `LuRadioGroup` / `LuCheckboxGroup` |

### 3.2 命名与认知成本校准（去历史包袱）

部分组件名称沿用了老 LuLu UI 的术语，与现代 Vue/React 开发者习惯存在一定落差，建议**保留原名或提供别名导出（兼容不破坏）**：

| 当前名称 | 现代主流通名 | 建议 |
| :--- | :--- | :--- |
| `LuDrop` | `Dropdown` / `DropdownMenu` | 保留 `LuDrop`，在 `package.json#exports` 增加 `LuDropdown.vue` 别名或文档显式标注 |
| `LuLightTip` | `Toast` / `Message` | 保留 `LuLightTip` 致敬 LuLu，Composable 可同时导出 `useToast` 别名，并支持多条堆叠与手动关闭 |
| `LuTips` | `Tooltip` | 保留 `LuTips`（纯 CSS 零 JS 是特色），搜索关键词补充 `tooltip` |
| `LuRange` | `Slider` | 搜索关键词与文档补充 `Slider` 别名 |

### 3.3 分类体系微调建议

当前 6 个分类中「基础」和「布局」混杂了导航与反馈组件。参考 Naive UI / Element Plus / Nuxt UI，建议微调为 **6 个语义更清晰的分类**：

1. **基础与配置**：`LuButton`、`LuIcon`、`LuTag`、`LuKbd`、`LuConfigProvider`
2. **布局**：`LuLayout`、`LuSpace`、`LuScrollbar`、`LuCard`（+ 拟新增 `LuDivider`）
3. **导航**：`LuBreadcrumb`、`LuTab`、`LuPagination`、`LuCommand`（+ 拟新增 `LuSteps`）
4. **表单**：`LuForm`、`LuInput`、`LuTextarea`、`LuSelect`、`LuCheckbox`、`LuRadio`、`LuSwitch`、`LuRange`（+ 拟新增 `LuSegmented`）
5. **交互浮层**：`LuDialog`、`LuDrawer`、`LuDrop`（+ 拟新增 `LuPopover`）
6. **数据与反馈**：`LuTable`、`LuCollapse`、`LuCodeBlock`、`LuAlert`、`LuLightTip`、`LuTips`、`LuLoading`、`LuProgress`、`LuEmpty`（+ 拟新增 `LuSkeleton`、`LuAvatar`、`LuBadge`）

---

## 四、高频刚需组件缺口评估（按零 VDOM 性价比排序）

### P0：零 JS（0 B JS）高 ROI 必补组件（现代站点几乎必用）

1. **`LuDivider`（分割线）**：支持水平/垂直、居中文字标题、虚线样式；纯 CSS 0 B JS，配合 `LuLayout`/`LuSpace` 完善布局闭环。
2. **`LuSkeleton`（骨架屏）**：现代应用已大量用骨架屏取代转圈 `LuLoading`，支持文本行、圆形头像、矩形卡片与脉冲动画，纯 CSS 0 B JS。
3. **`LuAvatar`（头像）**：支持图片、文字首字母兜底、尺寸与在线状态点、头像组（`AvatarGroup`），纯 CSS 0 B JS。
4. **`LuBadge`（微标/角标）**：附着于图标或按钮右上角的数字、溢出封顶（`99+`）或状态红点，与独立标签 `LuTag` 职责互补，纯 CSS 0 B JS。
5. **`LuSegmented`（分段控制器）**：AntD 5 / Arco / Naive / Nuxt UI 近年极高频组件（如「日 / 周 / 月」或视图切换）；利用原生 `<input type="radio">` + CSS `:has()` 可实现接近 **0 B JS** 的高质感切换体验。

### P1：中后台表单与交互体验关键补齐

1. **`LuCheckboxGroup` / `LuRadioGroup`**（或给现有组件增加 `options` 数组快捷渲染）：解决多选/单选组的数据绑定样板代码问题。
2. **`LuFormItem`（表单项容器）**：目前 `LuForm` 偏整体数据驱动；补充独立的 `LuFormItem`（统一 `label`、`required` 星号、错误文案、辅助提示、水平/垂直排布），可大幅提升自由编排表单的灵活性（对标 Element Plus / Naive UI / Nuxt UI `UFormField`）。
3. **`LuPopover` / 气泡确认模式**：基于浏览器原生 `popover="auto"` 属性 + 轻量锚点定位实现，兼顾轻量卡片浮层与危险操作二次确认（替代部分过重的 `LuDialog`）。
4. **`LuDescriptions` / 指标统计块**：详情页与仪表盘极高频的键值对展示，纯 CSS Grid 0 B JS。

### 明确克制（暂不引入）

- 重型虚拟滚动树（`TreeSelect`）、穿梭框（`Transfer`）、多级级联（`Cascader`）、富文本编辑器、日历排程器等——此类组件强依赖复杂运行时状态机，违背 `vue-static` 轻量静态优先的定位，交由业务按需组合更合理。

---

## 五、API 设计与文档体验的可借鉴模式

### 5.1 架构与 API 层面（5 项高价值改进）

1. **受控 + 非受控双模式（借鉴 Nuxt UI / Reka UI）**
   - `LuDialog`、`LuDrawer`、`LuTab`、`LuCollapse` 同时支持开箱即用的非受控模式（如内置 `#trigger` / `defaultValue`）与标准受控 `v-model:open` / `v-model`，兼顾纯展示站点与复杂业务状态。
2. **原生 Web Platform 红利最大化（本库独有优势）**
   - **手风琴互斥**：`LuCollapse` 可利用原生 `<details name="group">` 在现代浏览器中实现 **0 B JS 手风琴互斥**。
   - **浮层入场动效**：结合原生 CSS `@starting-style` + `transition-behavior: allow-discrete`，让 `<dialog>` 与 `popover` 的开关动画彻底摆脱 JS 定时器。
   - **表单联动**：利用 CSS `:has(:invalid)` / `:has(:checked)` 减少不必要的 JS 类名切换。
3. **统一全局设计令牌契约（深化 `LuConfigProvider`）**
   - 逐步排查所有组件，确保每个组件的尺寸都响应 `--ui-component-height` / `--ui-font-size`，圆角响应 `--ui-radius`，动效响应 `--ui-animate-time`，状态色响应 `--ui-blue` / `--ui-green` / `--ui-orange` / `--ui-red`。
4. **键盘导航与 A11y 闭环（借鉴 Reka UI / shadcn）**
   - `LuTab` 补全 `ArrowLeft / ArrowRight / Home / End` 焦点移动；`LuDrop` 补全 `ArrowDown / ArrowUp / Enter` 菜单选择与 `aria-expanded`；`LuDialog` / `LuDrawer` 关闭后自动将焦点归还触发按钮。
5. **高频命令式快捷工具（借鉴 Arco / Naive / Sonner）**
   - 已有 `useLightTip()`（toast）；可补充极轻量的 `confirmDialog({ title, description, variant: 'danger' }): Promise<boolean>`，消除删除确认弹窗在模板里反复声明的样板代码。

### 5.2 API 文档可读性升级（Props / Events / Slots 语义高亮）

目前组件文档的 API 表格中，`.md-table td code` 将背景和边框完全去掉，导致 **属性名、TS 类型、默认值** 视觉上混在一起。参考 **VitePress、Nuxt UI、Element Plus、Naive UI** 的文档实践，**非常值得做构建期静态语义增强（0 B 客户端 JS）**：

1. **名称列（第 1 列）区分三类契约**：
   - **Props**：加粗等宽字体 + 柔和品牌色浅底（如 `variant`），清晰锚定视线。
   - **Events（`@xxx`）**：带独立柔和琥珀/紫色徽标，与 Props 一眼区分。
   - **Slots（`#xxx`）**：带独立柔和青/绿色徽标。
   - **拆行规范**：将当前 `loading / disabled / block` 等合并行拆分为逐行独立描述，避免扫描困难。
2. **类型列（第 2 列）轻量语法着色**：
   - 利用现有的构建期 `Shiki` 或轻量正则 tokenizer，为 `'sm' | 'md' | 'lg'`、`(value: string) => void`、`boolean` 等 TypeScript 类型施加低饱和等宽着色与柔和底块（严格构建期产出，不增加任何运行时 JS）。
3. **默认值列（第 3 列）弱化与区分**：
   - 字面量（`'md'`、`false`、`0`）使用中性微底块；无默认值（`—`）用淡灰色呈现。

---

## 六、建议的渐进式落地路线图

| 阶段 | 核心交付 | 预期收益 |
| :--- | :--- | :--- |
| **Phase 1：文档自举与阅读体验收口** | ① 全站用 `LuSpace` + `LuLayout` 彻底替换手写布局；② 实现 API 表格的构建期 Props / Events / Slots / Type 语义高亮与合并行拆分；③ 校准 6 大文档分类 | 100% 真自举，API 查表效率显著提升 |
| **Phase 2：零 JS 高频组件补全** | 新增 `LuDivider`、`LuSkeleton`、`LuAvatar`、`LuBadge`、`LuSegmented`（全部 0 B JS） | 覆盖 95% 现代官网、文档站与中后台基础界面需求 |
| **Phase 3：表单组与原生浮层升级** | ① 补齐 `LuCheckboxGroup` / `LuRadioGroup` / `LuFormItem`；② 引入基于原生 `popover` API 的 `LuPopover`；③ 补全 `LuTab`/`LuDrop` 键盘无障碍与 `confirmDialog()` | 表单与交互体验追平主流 Vue 3 组件库，同时保持极致轻量 |
