---
name: LuSwitch
slug: lu-switch
title: 开关
category: 表单
order: 14
tier: 细粒度交互 JS
importPath: lulu-for-vuestatic/LuSwitch.vue
usageCode: "<LuSwitch label=\"启用 Lightning CSS 压缩\" :checked=\"true\" :show-status=\"true\" @change=\"onChange\" />"
summary: "具备 role=\"switch\" 语义、平滑圆柄过渡及可选状态文案的即时切换开关。"
---

适用于即时生效的布尔开关偏好（如启用压缩、自动刷新），内置 `role="switch"` 无障碍语义；若选项需随表单提交生效，建议改用 `LuCheckbox`。

## 代码演示

:::demo switch-interactive
title: 三档尺寸、即时切换与状态反馈
description: 支持 sm / md / lg 尺寸；点击轨道或文字均可切换，并通过 @change 回调同步外部状态。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `''` | 开关右侧说明文字 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 开关轨道与滑块尺寸 |
| `checked` | `boolean` | `false` | 初始开启状态 |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `showStatus` | `boolean` | `false` | 是否显示开启/关闭状态文本 |
| `onLabel` | `string` | `'已开启'` | 开启状态文案 |
| `offLabel` | `string` | `'已关闭'` | 关闭状态文案 |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@change` | `(checked: boolean) => void` | 开关状态切换时触发 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-switch-width` | `44px` | 开关轨道宽度（`sm` `36px` / `lg` `52px`） |
| `--lu-switch-height` | `24px` | 开关轨道高度（`sm` `20px` / `lg` `28px`，滑块尺寸随高度自动联动） |
