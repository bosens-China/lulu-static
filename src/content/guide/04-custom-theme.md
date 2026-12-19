---
slug: custom-theme
title: 定制主题
group: 主题与架构
order: 4
summary: 基于 Global (--ui-*) -> Semantic (--ui-*) -> Component (--lu-*) 三层原生 CSS 设计令牌，实现全局换肤、品牌预设与组件微调。
---

## 三层 CSS 设计令牌

全部 39 个组件采用三层原生 CSS 自定义属性（Design Tokens）驱动，不依赖 Sass 变量重编译或原子化 CSS 框架：

```text
Layer 1 · Global Tokens (--ui-*)      品牌色板、语义色、间距阶梯、圆角、基准高度、字号与动效
   ↓ CSS 继承与 var() 引用
Layer 2 · Semantic Tokens (--ui-*)    画布与浮层表面、正文与标题字色、边框层级、焦点环与选中态
   ↓ var(--lu-xxx, var(--ui-yyy, fallback))
Layer 3 · Component Tokens (--lu-*)   各组件暴露的尺寸、圆角、内边距与表面覆写接口
```

借助浏览器原生的 CSS 继承机制，无论是 `:root` / `html.dark` 全局换肤，还是局部容器覆写，运行时开销均为 **0 B JS**：

- **调整 `--ui-*`**：所有组件同步响应品牌色、圆角、控件高度与暗黑表面。
- **调整 `--lu-*`**：仅影响单个组件形态（例如将 `--lu-button-radius` 设为 `999px` 实现胶囊按钮，不改变输入框或卡片圆角）。
- **派生令牌说明**：`--ui-focus-ring` 与 `--ui-list-selected` 在 `:root` / `html.dark` 通过 `color-mix(..., var(--ui-blue) ...)` 派生。在 `:root` 修改 `--ui-blue` 会自动重算；若在页面局部容器修改主色，推荐使用 `<LuConfigProvider primary-color="...">`，或在同一选择器中一并覆写这两个派生令牌。

## 全局覆写样式表

在引入 `@vue-static-template/lulu/tokens.css` 之后加载自定义 `theme.css`：

```css
/* theme.css —— 在 tokens.css 之后引入 */
:root {
  /* Layer 1 & 2 · 全局品牌色与几何密度 */
  --ui-blue: #109966;
  --ui-dark-blue: #0a754d;
  --ui-radius: 6px;
  --ui-component-height: 38px;
  --ui-font: 14px;
  --ui-space: 12px;
  --ui-animate-time: 0.18s;

  /* Layer 3 · 组件级微调 */
  --lu-button-radius: 999px;
  --lu-card-radius: 10px;
  --lu-dialog-radius: 12px;
}

/* 暗黑模式同步调优主色亮度，确保对比度 */
html.dark {
  --ui-blue: #34d399;
  --ui-dark-blue: #10b981;
  --ui-page-bg: #09090b;
  --ui-white: #111113;
}
```

## 多品牌预设与在线调色

通过属性选择器（如 `:root[data-brand="indigo"]`）可在零 JS 下维护多套品牌或租户主题：

```css
:root[data-brand='indigo'] {
  --ui-blue: #4f46e5;
  --ui-dark-blue: #3730a3;
  --ui-radius: 6px;
}

html.dark[data-brand='indigo'] {
  --ui-blue: #818cf8;
  --ui-dark-blue: #6366f1;
}
```

也可以点击文档站顶栏右上角的调色盘图标，在内置品牌预设间实时调节主色、圆角、高度与字号，并直接复制生成的 CSS 代码片段。

## Global & Semantic Tokens（`--ui-*`）

| Token | 浅色默认值 | 暗黑默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `--ui-blue` | `#2a80eb` | `#3b82f6` | 品牌主色（按钮主色、链接、选中态与焦点高亮） |
| `--ui-dark-blue` | `#0057c3` | `#60a5fa` | 主色悬停 / 按下交互色 |
| `--ui-green` | `#1cad70` | `#22c55e` | 成功语义色 |
| `--ui-orange` | `#f59b00` | `#f59e0b` | 警告语义色 |
| `--ui-red` | `#eb4646` | `#ef4444` | 危险 / 校验错误语义色 |
| `--ui-page-bg` | `#ffffff` | `#09090b` | 页面根画布底色 |
| `--ui-white` | `#ffffff` | `#111113` | 卡片、抽屉、弹窗与表单控件表面色 |
| `--ui-light` | `#f7f9fa` | `#131316` | 次级表面 / 侧栏 / 表头背景色 |
| `--ui-heading` | `#1e2433` | `#fafafa` | 标题与强调文本色 |
| `--ui-dark` | `#4c5161` | `#d4d4d8` | 正文默认文本色 |
| `--ui-gray` | `#767f90` | `#a1a1aa` | 辅助说明与占位符文本色 |
| `--ui-dark-gray` | `#a2a9b6` | `#71717a` | 弱化文本与图标色 |
| `--ui-border` | `#d0d0d5` | `#27272a` | 控件与容器主边框色 |
| `--ui-dark-border` | `#ababaf` | `#3f3f46` | 悬停加深边框色 |
| `--ui-light-border` | `#ededef` | `#1c1c20` | 分割线与轻量描边色 |
| `--ui-list-hover` | `#f0f7ff` | `#1a1a1f` | 列表 / 菜单项悬停背景色 |
| `--ui-list-selected` | `color-mix(... 14%)` | `color-mix(... 18%)` | 列表 / 下拉选中态背景色（由 `--ui-blue` 与 `--ui-white` 派生） |
| `--ui-focus-ring` | `color-mix(... 28%)` | `color-mix(... 42%)` | 焦点外环阴影色（由 `--ui-blue` 派生） |
| `--ui-disabled` | `#ccd0d7` | `#52525b` | 禁用态文本与边框色 |
| `--ui-disabled-bg` | `#f5f7fa` | `#16161a` | 禁用态背景色 |
| `--ui-radius` | `4px` | 继承 | 全局基础圆角半径 |
| `--ui-component-height` | `40px` | 继承 | 按钮、输入框与选择器默认高度 |
| `--ui-font` | `14px` | 继承 | 组件基准字号 |
| `--ui-space` | `12px` | 继承 | 默认组件间距（另有 `--ui-space-xs/sm/md/lg/xl`） |
| `--ui-z-index` | `100` | 继承 | 浮层基础层级锚点（弹出层与轻提示据此递增） |
| `--ui-animate-time` | `0.2s` | 继承 | 过渡动效时长（`prefers-reduced-motion` 自动归 `0s`） |
| `--ui-scrollbar-size` | `6px` | 继承 | 滚动条宽度（配套 `--ui-scrollbar-thumb` 等） |

## Component Tokens（`--lu-*`）

所有组件级令牌均带 `var(--ui-*, fallback)` 兜底值，可在 `:root`、任意父级选择器或 `<LuConfigProvider :tokens="...">` 中覆写：

| 组件 | 公开组件令牌（`--lu-*`） | 默认回退基准 |
| :--- | :--- | :--- |
| `LuButton` | `--lu-button-height`、`--lu-button-radius`、`--lu-button-padding-x`、`--lu-button-font-size`、`--lu-button-icon-size` | `--ui-component-height` / `--ui-radius` / `--ui-font` |
| `LuInput` | `--lu-input-height`、`--lu-input-radius`、`--lu-input-padding-x` | `--ui-component-height` / `--ui-radius` / `11px` |
| `LuTextarea` | `--lu-textarea-radius`、`--lu-textarea-padding` | `--ui-radius` / `10px 12px` |
| `LuSelect` | `--lu-select-height`、`--lu-select-radius` | `--ui-component-height` / `--ui-radius` |
| `LuSwitch` | `--lu-switch-width`、`--lu-switch-height` | `44px` / `24px`（按 `size` 缩放） |
| `LuCheckbox` | `--lu-checkbox-size`、`--lu-checkbox-radius` | `18px` / `--ui-radius` |
| `LuRadio` | `--lu-radio-size` | `18px`（按 `size` 缩放） |
| `LuForm` / `LuFormItem` | `--lu-form-gap`、`--lu-form-item-label-width` | `16px` / `100px` |
| `LuDialog` | `--lu-dialog-radius`、`--lu-dialog-padding` | `calc(--ui-radius + 4px)` / `20px` |
| `LuDrawer` | `--lu-drawer-width`、`--lu-drawer-padding` | `400px` / `20px` |
| `LuPopover` | `--lu-popover-padding`、`--lu-popover-radius` | `14px` / `calc(--ui-radius + 2px)` |
| `LuDrop` | `--lu-drop-min-width`、`--lu-drop-radius` | `156px` / `--ui-radius` |
| `LuTable` | `--lu-table-cell-padding`、`--lu-table-header-bg`、`--lu-table-radius` | `12px 14px` / `--ui-light` / `--ui-radius` |
| `LuPagination` | `--lu-pagination-item-size`、`--lu-pagination-radius` | `34px` / `--ui-radius` |
| `LuTag` | `--lu-tag-radius`、`--lu-tag-height` | `--ui-radius` / `24px` |
| `LuAlert` | `--lu-alert-radius`、`--lu-alert-padding` | `--ui-radius` / `12px 14px` |
| `LuProgress` | `--lu-progress-height`、`--lu-progress-radius` | `8px` / `999px` |
| `LuLightTip` | `--lu-light-tip-radius` | `--ui-radius` |
| `LuAvatar` / `LuBadge` | `--lu-avatar-radius`、`--lu-badge-height` | `--ui-radius` / `18px` |
| `LuCard` / `LuCollapse` | `--lu-card-padding`、`--lu-card-radius`、`--lu-collapse-radius` | `18px` / `calc(--ui-radius + 2px)` |
| `LuSegmented` / `LuRange` | `--lu-segmented-radius`、`--lu-range-track-height` | `--ui-radius` / `4px` |

## 局部覆盖与类型入口

- 需要仅改变某个区域或卡片内的令牌（并自动派生焦点环与选中态）时，请使用 [全局配置与局部覆盖](./config-provider.html)。
- 编写主题脚本或二次封装组件时，可从 `@vue-static-template/lulu/types` 导入 `LuThemeMode`、`LuThemePreset`、`LuConfigOptions`、`LuSize`、`LuSemanticVariant` 等公共类型（零运行时开销）。
