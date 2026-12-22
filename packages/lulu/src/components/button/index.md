---
name: LuButton
slug: lu-button
title: 按钮
category: 基础
order: 1
tier: 纯静态 · 0 B JS
importPath: "@vue-static-template/lulu/LuButton.vue"
usageCode: "<LuButton variant=\"primary\" icon=\"zap\">发布构建</LuButton>"
summary: "重构为现代 Vue API 的 LuLu Edge 按钮，支持 7 种语义变体、内置图标、纯图标按钮、加载态及链接自动切换。"
---

用于触发页面操作或链接跳转。主操作使用 `variant="primary"`，工具栏操作可组合 `icon-only` 与 `ghost` / `text`，传入 `href` 时自动渲染为原生 `<a>` 标签（0 B JS）。

## 代码演示

:::demo button-variants
title: 语义变体与基础样式
description: 覆盖 default、primary、success、warning、danger、ghost 与 text 七种清晰视觉层级。
:::

:::demo icons-sizes
title: 图标按钮、圆形与三档尺寸
description: 直接通过 icon 属性内联静态 SVG，支持 icon-only 工具栏按钮与 sm / md / lg 尺寸。
:::

:::demo states-links
title: 加载态、禁用态与原生链接
description: loading 使用纯 CSS 旋转弧线实现（0 B JS）；传入 href 后自动渲染原生 <a> 元素。
:::

> **运行时动态切换图标**（明暗主题切换、复制成功反馈、播放 / 暂停等）请使用 `#icon` 插槽放入多个静态 `<LuIcon>`，再用 `v-show` 切换，保持细粒度更新且不额外加载 `LuButton` 脚本；不要把响应式 `computed` 传给 `:icon`（如 `:icon="iconName"`）。原因：`vite-plugin-vue-static@0.16.0` 会为响应式 `icon` 生成 `lu-button.js`，其中调用的 `resolveIconMeta` 未被导入，运行时报 `resolveIconMeta is not defined`；待上游修复前请使用下方写法。

```vue
<LuButton icon-only aria-label="切换主题" @click="toggleDark">
  <template #icon>
    <LuIcon v-show="!isDark" name="sun" />
    <LuIcon v-show="isDark" name="moon" />
  </template>
</LuButton>
```

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `variant` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'ghost' \| 'text'` | `'default'` | 按钮语义视觉风格 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 按钮高度与图标尺寸，跟随 `--ui-component-height` 与 `--ui-font` |
| `icon` | `LuIconName` | `undefined` | 内置静态 SVG 图标名称（仅用于**静态**图标；运行时动态切换请使用 `#icon` 插槽，见下方提示） |
| `iconOnly` | `boolean` | `false` | 纯图标正方形 / 圆形模式，需配合 `ariaLabel` 使用 |
| `circle` | `boolean` | `false` | 全圆角胶囊 / 正圆外观 |
| `href` | `string` | `''` | 传入后自动渲染为原生 `<a>` 链接 |
| `target` | `string` | `''` | 链接模式下的 `target` 属性（如 `'_blank'`） |
| `nativeType` | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生 `<button>` 的 `type` 属性 |
| `loading` | `boolean` | `false` | 加载态，显示纯 CSS 旋转指示器并阻止重复点击 |
| `disabled` | `boolean` | `false` | 禁用按钮交互 |
| `block` | `boolean` | `false` | 撑满父容器宽度的通栏按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签，推荐在 `iconOnly` 模式下显式设置 |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@click` | `(event: MouseEvent) => void` | 原生点击事件透传至根节点 |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#default` | 按钮文本内容 |
| `#icon` | 自定义前缀图标；需要运行时切换图标时放入多个 `<LuIcon>` 并配合 `v-show` |

## CSS Tokens

| Token | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--lu-button-height` | `var(--ui-component-height, 40px)` | 按钮高度（`sm` / `lg` 自动偏移 `-8px` / `+6px`） |
| `--lu-button-radius` | `var(--ui-radius, 4px)` | 按钮圆角半径 |
| `--lu-button-padding-x` | `16px` | 水平内边距（`sm`: `12px`，`lg`: `22px`） |
| `--lu-button-font-size` | `var(--ui-font, 14px)` | 按钮文字字号 |
| `--lu-button-icon-size` | `calc(var(--lu-button-font-size) * 1.2)` | 内置图标尺寸，随 `<LuConfigProvider size>` 自动缩放 |
