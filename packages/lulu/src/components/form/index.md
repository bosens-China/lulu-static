---
name: LuForm
slug: lu-form
title: 表单验证
category: 表单
order: 17
tier: 细粒度交互 JS
importPath: "@vue-static-template/lulu/LuForm.vue"
usageCode: "<LuForm validate-on=\"blur\" submit-text=\"校验并提交\" @valid-submit=\"onSubmit\"><LuInput name=\"email\" type=\"email\" required /></LuForm>"
summary: "声明式表单校验引擎：支持失焦实时校验、字段级行内报错、跨字段密码比对、复选组最少勾选及顶部 ErrorTip 汇总。"
---

基于原生 HTML 约束属性与扩展属性（`required`、`minlength`、`pattern`、`lu-type`、`match-field`、`data-lu-min-checked`）驱动表单校验，自动处理字段行内错误、顶部错误汇总与首个异常字段聚焦。

## 代码演示

:::demo full-validation
title: 完整校验场景（失焦即时反馈 + 密码一致性 + 复选组）
description: 直接提交或输入错误内容后失焦：同时展示字段行内错误、顶部 ErrorTip 汇总，并自动聚焦首个错误字段。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `validateOn` | `'blur' \| 'input' \| 'submit'` | `'blur'` | 实时校验触发时机 |
| `submitText` | `string` | `'提交表单'` | 默认底栏提交按钮文案 |
| `resetText` | `string` | `'重置'` | 默认底栏重置按钮文案 |
| `showReset` | `boolean` | `true` | 是否在默认底栏显示重置按钮 |
| `showActions` | `boolean` | `true` | 是否渲染底部操作区 |
| `showSummary` | `boolean` | `true` | 校验失败时是否在顶部显示 ErrorTip 汇总 |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@validSubmit` | `(values: Record<string, FormFieldValue>) => void` | 全部字段校验通过并提交时触发 |
| `@invalidSubmit` | `(message: string, errors: Record<string, string>) => void` | 存在校验错误时触发，返回首条摘要与字段错误映射 |
| `@reset` | `() => void` | 表单重置并清空校验状态后触发 |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#default` | 表单字段与分组内容区 |
| `#actions` | 自定义底部操作区（默认内置 `LuButton` 提交与重置按钮） |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-form-gap` | `16px` | 表单字段与表单区块之间的垂直间距 |
