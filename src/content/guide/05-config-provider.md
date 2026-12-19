---
slug: config-provider
title: 全局配置与局部覆盖
group: 主题与架构
order: 5
summary: 使用 0 B JS 的 LuConfigProvider 在应用根节点或局部容器内级联覆盖密度、圆角、品牌色、间距、动效与 --lu-* 组件令牌。
---

## 零运行时的 CSS 级联机制

不同于依赖 `provide / inject` 或 Context 的运行时配置方案，`LuConfigProvider` 直接在容器节点输出标准内联 CSS 自定义属性，借助浏览器原生继承完成全站或局部配置覆盖，编译产物严格为 **0 B JS**。

传入 `primary-color` 时，`LuConfigProvider` 除设置 `--ui-blue` 外，还会自动为当前子树派生三个交互令牌，避免局部区域继承 `:root` 的默认蓝色：

- `--ui-dark-blue`：悬停/按压加深态（未指定 `primary-hover-color` 时通过 `color-mix` 自动计算）；
- `--ui-focus-ring`：焦点外环阴影（`color-mix(in srgb, <primaryColor> 28%, transparent)`）；
- `--ui-list-selected`：列表与下拉选中底色（`color-mix(in srgb, <primaryColor> 14%, var(--ui-white, #ffffff))`）。

> 若需覆写上述派生结果，在 `tokens` 字典中传入 `focus-ring` / `--ui-focus-ring` 或 `list-selected` / `--ui-list-selected` 即可。

## 根布局全局配置

在根布局（如 `src/pages/(site)/layout.vue`）顶层包裹 `<LuConfigProvider>`，即可设定全站默认密度、圆角与主色：

```vue
<script setup lang="ts">
import LuConfigProvider from '@vue-static-template/lulu/LuConfigProvider.vue'
</script>

<template>
  <LuConfigProvider size="md" :radius="6" primary-color="#2a80eb">
    <slot />
  </LuConfigProvider>
</template>
```

## 嵌套局部覆盖与 `--lu-*` 令牌

内层 `<LuConfigProvider>` 会自动覆盖外层配置；`tokens` 字典同时支持省略前缀的 `--ui-*` 短写键与完整的 `--lu-*` 组件级令牌：

```vue
<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuConfigProvider from '@vue-static-template/lulu/LuConfigProvider.vue'
import LuInput from '@vue-static-template/lulu/LuInput.vue'
import type { LuConfigOptions } from '@vue-static-template/lulu/types'

const compactTokens: LuConfigOptions['tokens'] = {
  '--lu-button-radius': '999px',
  '--lu-input-padding-x': '10px',
}
</script>

<template>
  <LuConfigProvider size="md" :radius="6">
    <section>常规内容区域</section>

    <LuConfigProvider
      size="sm"
      :radius="4"
      primary-color="#109966"
      motion="none"
      :tokens="compactTokens"
    >
      <LuButton variant="primary">紧凑胶囊按钮</LuButton>
      <LuInput placeholder="32px 紧凑输入框" />
    </LuConfigProvider>
  </LuConfigProvider>
</template>
```

## 配置项一览

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `theme` | `'inherit' \| 'light' \| 'dark'` | `'inherit'` | 局部强制亮/暗色作用域（输出 `data-lu-theme`） |
| `size` | `'sm' \| 'md' \| 'lg'` | `undefined` | 预设三档全局密度（同步调节控件高度、字号与间距） |
| `primaryColor` | `string` | `undefined` | 覆盖 `--ui-blue`，并自动派生 `--ui-dark-blue`、`--ui-focus-ring`、`--ui-list-selected` |
| `primaryHoverColor` | `string` | `undefined` | 手动指定主色悬停态 `--ui-dark-blue` |
| `successColor` | `string` | `undefined` | 覆盖成功语义色 `--ui-green` |
| `warningColor` | `string` | `undefined` | 覆盖警告语义色 `--ui-orange` |
| `dangerColor` | `string` | `undefined` | 覆盖危险语义色 `--ui-red` |
| `radius` | `number \| string` | `undefined` | 统一覆写 `--ui-radius` 圆角半径 |
| `componentHeight` | `number \| string` | `undefined` | 覆盖 `--ui-component-height`（优先级高于 `size`） |
| `fontSize` | `number \| string` | `undefined` | 覆盖 `--ui-font`（优先级高于 `size`） |
| `space` | `number \| string` | `undefined` | 覆盖 `--ui-space` 默认间距（优先级高于 `size`） |
| `motion` | `'normal' \| 'fast' \| 'none'` | `undefined` | 控制 `--ui-animate-time`（`0.2s` / `0.1s` / `0s`） |
| `scrollbarSize` | `number \| string` | `undefined` | 覆盖 `--ui-scrollbar-size` 滚动条宽度 |
| `zIndex` | `number` | `undefined` | 覆盖 `--ui-z-index` 浮层基础层级 |
| `tokens` | `Record<string, string \| number>` | `undefined` | 透传任意 `--ui-*`（可省前缀）或 `--lu-*` 组件级令牌，优先级最高 |
| `surface` | `boolean` | `false` | 为容器应用 `--ui-page-bg` 背景与 `--ui-dark` 文字色 |
| `tag` | `'div' \| 'section'` | `'div'` | 渲染的语义化容器标签 |

## 统一类型入口（`@vue-static-template/lulu/types`）

组件库提供纯类型聚合入口 `@vue-static-template/lulu/types`（0 B 运行时产物），统一导出配置、主题、尺寸、语义变体与各组件数据结构：

```ts
import type {
  LuConfigOptions,
  LuSize,
  LuSemanticVariant,
  LuThemeMode,
  LuThemePreset,
  LuLightTipVariant,
  LuTableColumn,
  LuSelectOption,
  FieldValidationRule,
} from '@vue-static-template/lulu/types'
```

更多嵌套与明暗混排示例可参阅组件文档 [LuConfigProvider](../components/lu-config-provider.html)。
