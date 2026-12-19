---
name: LuTextarea
slug: lu-textarea
title: 文本域
category: 表单
order: 11
tier: 细粒度交互 JS
importPath: "@vue-static-template/lulu/LuTextarea.vue"
usageCode: "<LuTextarea v-model=\"notes\" label=\"变更摘要\" name=\"notes\" :rows=\"4\" :maxlength=\"240\" clearable />"
summary: "多行文本输入控件，支持 v-model 双向绑定、@input 实时回调、clearable、字数上限展示与 LuForm 自动失焦校验。"
---

基于原生 `<textarea>` 构建的多行输入控件，支持 `v-model` 双向绑定、实时 `@input` 与 `clearable` 一键清空，适用于变更说明、备注与多行配置输入；配置 `maxlength` 自动在右上角标注字数上限，放入 `<LuForm>` 可直接参与失焦与提交校验。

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
| `modelValue` | `string` | `undefined` | 受控文本内容（支持标准 `v-model` 双向绑定） |
| `value` | `string` | `''` | 非受控初始文本内容（保留原生 `form.reset()` 恢复语义） |
| `clearable` | `boolean` | `false` | 有内容时在右上角显示一键清空按钮 |
| `rows` | `number` | `4` | 默认可见文本行数 |
| `maxlength` | `number` | `undefined` | 最大允许字符数（传入时自动展示上限标注） |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `readonly` | `boolean` | `false` | 只读状态 |
| `required` | `boolean` | `false` | 必填约束 |
| `error` | `string` | `''` | 独立字段模式下的错误提示文案 |
| `hint` | `string` | `''` | 独立字段模式下的辅助说明文案 |
| `width` | `string` | `''` | 自定义外层容器宽度 |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@update:modelValue` | `(value: string) => void` | 内容变更或清空时同步派发（用于 `v-model`） |
| `@input` | `(value: string) => void` | 每次输入或清空时实时触发 |
| `@change` | `(value: string) => void` | 失焦提交值变化或清空时触发 |
| `@clear` | `() => void` | 点击清空按钮时触发 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-textarea-radius` | `var(--ui-radius, 4px)` | 文本域圆角 |
| `--lu-textarea-padding` | `10px 12px` | 文本域内边距（`sm` `7px 10px` / `lg` `12px 14px`） |
