---
name: LuTextarea
slug: lu-textarea
title: 文本域
category: 表单
order: 11
tier: 纯静态 · 0 B JS
importPath: "@vue-static-template/lulu/LuTextarea.vue"
usageCode: "<LuTextarea label=\"变更摘要\" name=\"notes\" :rows=\"4\" :maxlength=\"240\" required />"
summary: "多行文本输入控件，支持字数上限展示、纵向缩放、错误态与 LuForm 自动失焦校验。"
---

基于原生 `<textarea>` 构建的零 JS 多行输入控件，适用于变更说明、备注与多行配置输入；配置 `maxlength` 自动在右上角标注字数上限，放入 `<LuForm>` 可直接参与失焦与提交校验。

## 代码演示

:::demo textarea-basic
title: 标准多行输入与上限标注
description: 自动对齐标签与字数上限，并支持纵向拖拽调整高度。
:::

:::demo textarea-states
title: 三档尺寸、校验错误与禁用状态
description: 支持 sm / md / lg 尺寸切换；传入 error 时高亮红框并关联 aria-describedby。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `''` | 独立字段模式下的标签文案（配合 `LuFormItem` 时可省略） |
| `name` | `string` | `''` | 原生表单字段名 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 内边距与字号尺寸档位 |
| `placeholder` | `string` | `''` | 占位提示文案 |
| `value` | `string` | `''` | 初始文本内容 |
| `rows` | `number` | `4` | 默认可见文本行数 |
| `maxlength` | `number` | `undefined` | 最大允许字符数（传入时自动展示上限标注） |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `readonly` | `boolean` | `false` | 只读状态 |
| `required` | `boolean` | `false` | 必填约束 |
| `error` | `string` | `''` | 独立字段模式下的错误提示文案 |
| `hint` | `string` | `''` | 独立字段模式下的辅助说明文案 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-textarea-radius` | `var(--ui-radius, 4px)` | 文本域圆角 |
| `--lu-textarea-padding` | `10px 12px` | 文本域内边距（`sm` `7px 10px` / `lg` `12px 14px`） |
