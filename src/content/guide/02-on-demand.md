---
slug: on-demand
title: 按需引入与零 JS
group: 快速开始
order: 2
summary: 了解 vite-plugin-vue-static 的子路径按需引入、静态组件 0 B JS 编译策略与实测产物体积。
---

## 子路径按需引入

传统组件库通过 `app.use()` 在运行时注册全量组件与 VDOM 渲染器，即使页面只包含少量基础元素，首屏也会承担固定框架开销。

LuLu Static（`@vue-static-template/lulu`）通过 `package.json#exports` 为每个组件提供独立子路径，构建时仅编译当前页面实际导入的组件：

```vue
<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuDivider from '@vue-static-template/lulu/LuDivider.vue'
</script>

<template>
  <LuButton variant="primary">立即构建</LuButton>
  <LuDivider label="零 JS 输出" />
</template>
```

## 静态与交互自动分层

无需手动标记“服务端组件”或“客户端组件”，`vite-plugin-vue-static` 会根据模板与 `<script setup>` 依赖自动分层编译：

| 层次 | 代表组件 | 编译产物特征 |
| :--- | :--- | :--- |
| **纯静态组件（0 B JS）** | `LuButton`、`LuIcon`、`LuTag`、`LuKbd`、`LuAvatar`、`LuBadge`、`LuDivider`、`LuCard`、`LuSpace`、`LuLayout`、`LuScrollbar`、`LuConfigProvider`、`LuFormItem`、`LuCollapse`、`LuRadio`、`LuCheckbox` | 无外部 `<script>`，仅输出语义化 HTML 与作用域 CSS；折叠面板与单多选优先使用原生 `<details name>` 和 `<input>`；其中 31 个纯无状态组件在 `0.12.0+` 起可直接放进动态 `v-if` / `v-for` 内联展开 |
| **轻量交互组件** | `LuPagination`、`LuTab`、`LuDialog`、`LuDrawer`、`LuPopover`、`LuSegmented`、`LuDrop`、`LuSwitch`、`LuTable`、`LuForm`、`LuCommand` | 编译为细粒度 DOM 绑定函数，仅在用到 `watch` / 复杂对象 `ref` / 外部 `useXxx` 时共享轻信号内核（可用 `pnpm exec vue-static inspect` 查看每个组件的真实档位），不引入 VDOM 渲染器 |

## 实测产物体积对照（`vite-plugin-vue-static@0.6.2`）

以下两个最小基准页面可在浏览器 DevTools 的 Network 面板中直接验证 JS 请求数与体积：

| 验证页面 | 说明 | 实测 JS 体积（Raw / Gzip） | JS 文件数 |
| :--- | :--- | ---: | ---: |
| [minimal-button.html](../minimal-button.html) | 仅引入单个 `LuButton` 组件 | **0.0 / 0.0 KB** | **0** |
| [minimal-pagination.html](../minimal-pagination.html) | 仅引入单个交互组件 `LuPagination` | **5.3 / 1.7 KB** | **2** |

## 图标按需内联

`LuIcon` 的内置图标会在构建期静态内联为对应 `<svg><path /></svg>`，未使用的图标不会进入最终 HTML。需要自定义图标时，可通过 `defineIcon()` 单独定义并按需引入：

```ts
import { defineIcon } from '@vue-static-template/lulu/utils/icons'

export const RocketIcon = defineIcon([
  'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2',
  'M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2',
])
```
