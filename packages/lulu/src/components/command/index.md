---
name: LuCommand
slug: lu-command
title: 命令搜索面板
category: 导航
order: 19
tier: 细粒度交互 JS
importPath: "@vue-static-template/lulu/LuCommand.vue"
usageCode: "<LuCommand :items=\"searchItems\" trigger-label=\"搜索组件...\" shortcut-key=\"K\" />"
summary: "主流文档站 ⌘K 全局命令检索弹窗：基于原生 <dialog> Top Layer，具备 combobox / aria-activedescendant 无障碍语义与多实例快捷键防冲突机制。"
---

基于原生 `<dialog>` Top Layer 构建的 `⌘K` / `Ctrl+K` 全局检索与命令面板，支持静态 `items` 或 `indexUrl` 首次打开异步加载 JSON 索引、分组过滤、键盘上下导航、`combobox` 无障碍属性及移动端（`<= 640px`）自动收起文案与快捷键徽标为纯图标按钮。

## 代码演示

:::demo palette
title: ⌘K 命令面板交互演示
description: 点击下方触发按钮（或直接按 Ctrl+K / ⌘K）打开搜索弹窗，支持中英文关键词检索与键盘上下导航。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `open` | `boolean` | `undefined` | 受控展开状态（支持 `v-model:open`；未传入时为非受控模式） |
| `showTrigger` | `boolean` | `true` | 是否渲染内置触发按钮（设为 `false` 时配合 `v-model:open` 或全局快捷键打开） |
| `items` | `readonly LuCommandItem[]` | `[]` | 静态检索条目数组（`id`、`title`、`subtitle?`、`group`、`href?`、`keywords?`） |
| `indexUrl` | `string` | `''` | 异步搜索索引 JSON 地址（首次打开弹窗时按需 `fetch` 并缓存，支持返回 `LuCommandItem[]` 或 `{ items: LuCommandItem[] }`） |
| `hrefPrefix` | `string` | `''` | 相对链接跳转前缀（如传入布局 `rootPrefix`，自动将远程索引中的 `./guide/*` 等站点相对路径解析为当前路由层级对应的 `./` 或 `../`） |
| `triggerLabel` | `string` | `'搜索组件...'` | 触发按钮文案（`<= 640px` 窄屏与快捷键徽标一并隐藏） |
| `placeholder` | `string` | `'输入组件名、中文名或场景关键词...'` | 输入框占位文案 |
| `shortcut` | `string` | `'⌘K'` | 触发按钮右侧展示的快捷键角标文本 |
| `shortcutKey` | `string` | `undefined` | 全局 `⌘` / `Ctrl` + 按键快捷键；未传时从 `shortcut` 自动推导，传空字符串可关闭监听 |
| `emptyText` | `string` | `'没有找到匹配的组件或内容'` | 无命中结果时的空态提示文案 |
| `loadingText` | `string` | `'正在加载搜索索引...'` | `indexUrl` 异步加载中的提示文案 |
| `enableGlobalShortcut` | `boolean` | `true` | 是否注册全局快捷键监听（其他 `<dialog>` 打开时自动避让） |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@update:open` | `(open: boolean) => void` | 命令面板展开状态变化时触发（供 `v-model:open` 双向同步） |
| `@select` | `(item: LuCommandItem) => void` | 选中条目时触发（条目未提供 `href` 时仅派发事件） |
