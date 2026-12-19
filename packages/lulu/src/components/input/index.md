---
name: LuInput
slug: lu-input
title: 输入框
category: 表单
order: 10
tier: 细粒度交互 JS
importPath: "@vue-static-template/lulu/LuInput.vue"
usageCode: "<LuInput v-model=\"keyword\" type=\"search\" prefix-icon=\"search\" clearable placeholder=\"搜索内容...\" />"
summary: "支持 v-model 双向绑定、@input 实时检索、一键清空（clearable）、三档尺寸、图标前后缀及 LuForm 声明式校验的单行输入框。"
---

支持独立字段与原子控件两种模式：快速单页表单可直接传入 `label`、`hint`、`error`；复杂对齐布局建议配合 `<LuFormItem>` 使用并省略组件自身的标签与提示属性。放入 `<LuForm>` 后可通过 `required`、`minlength`、`lu-type`、`match-field` 触发实时校验。

## 代码演示

:::demo basic-icons
title: 标签、前缀图标与前后缀插槽
description: 通过 prefix-icon / suffix-icon 或 #prefix / #suffix 插槽应对搜索框、域名与单位输入。
:::

:::demo sizes-states
title: 三档尺寸与错误 / 禁用态
description: 支持 sm / md / lg 尺寸及无障碍 aria-invalid 错误提示。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `''` | 独立字段模式下的标签文案（配合 `LuFormItem` 时可省略） |
| `name` | `string` | `''` | 原生表单字段名 |
| `type` | `'text' \| 'email' \| 'password' \| 'search' \| 'url' \| 'number' \| 'tel'` | `'text'` | 原生 `<input>` 类型 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 输入框高度尺寸 |
| `placeholder` | `string` | `''` | 占位提示文案 |
| `modelValue` | `string` | `undefined` | 受控输入值（支持标准 `v-model` 双向绑定与父级响应式同步） |
| `value` | `string` | `''` | 非受控初始输入值（保留原生 `form.reset()` 恢复语义） |
| `clearable` | `boolean` | `false` | 有内容时显示一键清空按钮（清空后自动重新聚焦） |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `readonly` | `boolean` | `false` | 只读状态 |
| `required` | `boolean` | `false` | 必填约束 |
| `autocomplete` | `string` | `''` | 原生浏览器自动填充提示（如 `'email'`、`'current-password'`） |
| `inputmode` | `'none' \| 'text' \| 'tel' \| 'url' \| 'email' \| 'numeric' \| 'decimal' \| 'search'` | `undefined` | 移动端虚拟键盘类型提示 |
| `prefixIcon` | `LuIconName` | `undefined` | 内置静态 SVG 前缀图标 |
| `suffixIcon` | `LuIconName` | `undefined` | 内置静态 SVG 后缀图标 |
| `luType` | `string` | `''` | `LuForm` 扩展语义校验类型（如 `'mobile'`、`'idcard'`） |
| `matchField` | `string` | `''` | `LuForm` 跨字段比对目标字段名（如密码确认） |
| `error` | `string` | `''` | 独立字段模式下的错误提示文案 |
| `hint` | `string` | `''` | 独立字段模式下的底部说明文案 |
| `width` | `string` | `''` | 自定义外层容器宽度 |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@update:modelValue` | `(value: string) => void` | 输入内容或点击清空时同步派发（用于 `v-model`） |
| `@input` | `(value: string) => void` | 每次输入或清空时实时触发 |
| `@change` | `(value: string) => void` | 失焦提交值变化或清空时触发 |
| `@clear` | `() => void` | 点击一键清空按钮时触发 |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#prefix` | 自定义前缀文本或元素 |
| `#suffix` | 自定义后缀文本或元素 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-input-height` | `var(--ui-component-height, 40px)` | 输入框高度（`sm` / `lg` 自动相对增减 `6px`） |
| `--lu-input-radius` | `var(--ui-radius, 4px)` | 输入框圆角 |
| `--lu-input-padding-x` | `11px` | 输入框左右内边距（`sm` `9px` / `lg` `14px`） |
