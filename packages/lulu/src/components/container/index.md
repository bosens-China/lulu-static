---
name: LuContainer
slug: lu-container
title: 版心容器
category: 布局
order: 9
tier: 纯静态 · 0 B JS
importPath: "@vue-static-template/lulu/LuContainer.vue"
usageCode: "<LuContainer size=\"lg\" padding=\"md\">页面主内容区</LuContainer>"
summary: "零 JS 居中限宽版心容器，内置 sm / md / lg / xl / full 五档宽度与移动端安全留白，支持语义化标签切换。"
---

用于约束正文、专题页或官网区块的最大宽度并保持水平居中，移动端自动收敛左右安全内边距（0 B JS）。

## 代码演示

:::demo container-sizes
title: 五档版心宽度预设
description: 提供 sm (680px)、md (960px)、lg (1200px)、xl (1440px) 与 full (100%) 五档预设，适配文章阅读与宽屏展示。
:::

:::demo container-padding
title: 内边距规格与语义标签
description: 通过 padding 控制左右留白，通过 as 渲染为 div、section、main 或 article 语义元素。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'lg'` | 版心最大宽度档位 |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 水平内边距规格 |
| `as` | `'div' \| 'section' \| 'main' \| 'article'` | `'div'` | 渲染的语义化 HTML 标签 |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#default` | 居中限宽容器内的主体内容 |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-container-max-width` | `1200px` | 覆盖容器最大宽度 |
| `--lu-container-padding` | `24px` | 覆盖桌面端水平内边距（`sm`: `16px`，`lg`: `32px`） |
| `--lu-container-padding-mobile` | `16px` | 移动端（`<= 640px`）安全水平内边距 |
