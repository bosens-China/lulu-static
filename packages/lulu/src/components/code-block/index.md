---
name: LuCodeBlock
slug: lu-code-block
title: 高亮代码块
category: 数据
order: 29
tier: 细粒度交互 JS
importPath: "@vue-static-template/lulu/LuCodeBlock.vue"
usageCode: "<LuCodeBlock title=\"App.vue\" lang=\"vue\" :code=\"src\" :highlighted-html=\"html\" />"
summary: "内置 Shiki 双主题（github-light / github-dark）语法高亮承接器与一键复制按钮，复制成功自动弹出 useLightTip 反馈。"
---

用于展示预渲染的语法高亮代码并提供一键剪贴板复制。在构建期通过 Shiki 生成双主题高亮 HTML，运行时零高亮库开销并自动响应亮暗主题切换。

## 代码演示

:::demo highlight
title: 双主题 Shiki 语法高亮与一键复制
description: 切换顶栏亮色 / 暗色模式时，代码块背景与每个语法 Token 配色会实时同步切换。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `string` | `''` | 顶部文件名或代码片段标题 |
| `lang` | `string` | `'vue'` | 右侧显示的语言标识 |
| `code` | `string` | `''` | 原始源码文本（用于一键复制与无高亮兜底） |
| `highlightedHtml` | `string` | `''` | Shiki 预渲染的双主题高亮 HTML 字符串 |
| `showHeader` | `boolean` | `true` | 是否显示顶部标题与复制按钮条 |
