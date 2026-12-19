---
name: LuFormItem
slug: lu-form-item
title: 表单项
category: 表单
order: 19
tier: 纯静态 · 0 B JS
importPath: "@vue-static-template/lulu/LuFormItem.vue"
usageCode: "<LuFormItem label=\"项目名称\" :required=\"true\"><LuInput name=\"project\" /></LuFormItem>"
summary: "零运行时表单字段容器，统一管理标签、必填星号、辅助提示、错误校验文案以及垂直/水平排布。"
---

用于组合 `LuInput`、`LuSelect`、`LuRadio`、`LuSegmented` 等原子控件，统一管理字段标签、必填标记、辅助说明与错误文案，并可放入 `<LuForm>` 获得完整声明式校验。

## 代码演示

:::demo form-item-basic
title: LuForm + LuFormItem + 原子控件组合
description: 配合 LuForm 与原子化 LuInput / LuSelect 使用，支持垂直与水平对齐、窄屏自动回退及错误高亮。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `''` | 字段标签文本 |
| `forId` | `string` | `''` | 关联输入控件的 `id`，点击标签时自动聚焦 |
| `required` | `boolean` | `false` | 是否显示必填星号标记 |
| `hint` | `string` | `''` | 控件下方的辅助说明文案 |
| `error` | `string` | `''` | 校验错误文案（存在时优先于 `hint` 展示并高亮子控件边框） |
| `layout` | `'vertical' \| 'horizontal'` | `'vertical'` | 标签与控件的排布方式 |
| `labelWidth` | `string` | `''` | 水平排布时的标签列宽度，未设置时继承 `--lu-form-item-label-width`（默认 `112px`） |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#default` | 表单控件内容区域 |
| `#label` | 自定义字段标签内容 |
| `#extra` | 标签右侧的辅助操作或字数提示 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-form-item-label-width` | `112px` | 水平布局时的标签列宽度，可在外层容器或 `LuConfigProvider` 统一配置 |
