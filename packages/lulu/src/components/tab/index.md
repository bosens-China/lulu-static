---
name: LuTab
slug: lu-tab
title: 选项卡
category: 导航
order: 16
tier: 细粒度交互 JS
importPath: lulu-for-vuestatic/LuTab.vue
usageCode: "<LuTab :items=\"[{ key: 'a', label: '概览' }, { key: 'b', label: '配置' }]\" variant=\"line\"><template #panel1>概览内容</template><template #panel2>配置内容</template></LuTab>"
summary: "现代 items 数组 API 选项卡，支持 line / card / pill 三种视觉风格、禁用项与方向键/Home/End 键盘导航。"
---

通过 `items` 数组声明页签与禁用状态，按顺序通过 `#panel1` 至 `#panel5` 具名插槽承接对应面板内容，自动维护 `aria-controls` / `aria-labelledby` 关联与键盘焦点切换。

## 代码演示

:::demo line-disabled
title: 标准下划线风格与禁用页签
description: 支持 items 数组声明与键盘左右方向键自动跳过禁用页签。
:::

:::demo card-pill
title: 分段胶囊（pill）变体
description: 适合数据面板与工具栏视图切换。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `items` | `readonly LuTabItem[]` | `—` | 选项卡配置数组（未传时默认提供概览、配置两项） |
| `defaultActive` | `string` | `''` | 默认激活页签 `key`（为空时默认选中首项） |
| `variant` | `'line' \| 'card' \| 'pill'` | `'line'` | 视觉风格（下划线、卡片或分段胶囊） |

## Events

| 事件名 | 参数 | 说明 |
| :--- | :--- | :--- |
| `@change` | `(key: string) => void` | 切换激活页签时触发 |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#panel1` | 第 1 个页签对应的面板内容 |
| `#panel2` | 第 2 个页签对应的面板内容 |
| `#panel3` | 第 3 个页签对应的面板内容 |
| `#panel4` | 第 4 个页签对应的面板内容 |
| `#panel5` | 第 5 个页签对应的面板内容 |
