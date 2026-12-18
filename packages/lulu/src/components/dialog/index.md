---
name: LuDialog
slug: lu-dialog
title: 对话框
category: 交互
order: 20
tier: 细粒度交互 JS
importPath: lulu-for-vuestatic/LuDialog.vue
usageCode: "<LuDialog title=\"确认发布\" confirm-text=\"立即发布\" @confirm=\"onConfirm\"><p>确认将当前构建发布至生产环境吗？</p></LuDialog>"
summary: "基于原生 HTML <dialog> 的无障碍模态框，支持三档尺寸、危险确认变体、自定义触发器与遮罩退出。"
---

基于原生 `<dialog>` Top Layer 实现的模态对话框，适用于二次确认、危险操作拦截和短表单输入；复杂配置或长内容建议使用 `LuDrawer`。

## 代码演示

:::demo confirm-danger
title: 标准确认与危险删除弹窗
description: 通过 confirm-variant="danger" 突出不可逆操作风险，点击遮罩或按 Esc 可安全取消。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `string` | `'提示信息'` | 弹窗标题 |
| `description` | `string` | `''` | 标题下方副标题说明 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 弹窗宽度预设 |
| `width` | `string` | `''` | 自定义弹窗宽度（传入后覆盖 `size`） |
| `triggerLabel` | `string` | `'打开弹窗'` | 默认触发按钮文案 |
| `triggerVariant` | `'default' \| 'primary' \| 'danger' \| 'ghost'` | `'primary'` | 默认触发按钮语义风格 |
| `confirmText` | `string` | `'确定'` | 确认按钮文案 |
| `cancelText` | `string` | `'取消'` | 取消按钮文案 |
| `confirmVariant` | `'primary' \| 'danger'` | `'primary'` | 确认按钮语义风格 |
| `showFooter` | `boolean` | `true` | 是否显示默认底部操作栏 |
| `closeOnBackdrop` | `boolean` | `true` | 点击遮罩层是否关闭弹窗 |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@open` | `() => void` | 弹窗打开时触发 |
| `@close` | `() => void` | 弹窗关闭时触发 |
| `@confirm` | `() => void` | 点击确认按钮时触发 |
| `@cancel` | `() => void` | 点击取消按钮、遮罩或按 `Esc` 时触发 |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#trigger` | 自定义触发元素 |
| `#header` | 自定义弹窗头部区域 |
| `#default` | 弹窗主体内容 |
| `#footer` | 自定义弹窗底部操作栏 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-dialog-radius` | `calc(var(--ui-radius, 4px) + 4px)` | 对话框外层圆角 |
| `--lu-dialog-padding` | `20px` | 对话框主体及头部 / 底栏水平内边距 |
