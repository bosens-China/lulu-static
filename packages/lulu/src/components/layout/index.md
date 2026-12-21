---
name: LuLayout
slug: lu-layout
title: 页面布局
category: 布局
order: 8
tier: 纯静态 · 0 B JS
importPath: "@vue-static-template/lulu/LuLayout.vue"
usageCode: "<LuLayout sider-width=\"260px\"><template #sider>侧边栏</template><main>主内容区</main></LuLayout>"
summary: "零 JS 经典顶部/侧边栏/主体/底栏页面骨架容器，未传入的插槽区域自动折叠隐藏，窄屏自动响应堆叠。"
---

经典的 Header + Sider + Main + Footer 四区域页面骨架容器。通过 CSS `:empty` 自动隐藏未传入的插槽区域，并支持移动端响应式折叠（0 B JS）。

## 代码演示

:::demo layout-shell
title: 经典顶部 + 侧边栏 + 主体 + 底栏布局
description: 配合 LuScrollbar 在侧边栏内提供独立细滚动条，支持左/右侧栏切换与发丝分割线。
:::

## Props

| 名称 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `siderWidth` | `string` | `'264px'` | 桌面端侧边栏宽度 |
| `siderPosition` | `'left' \| 'right'` | `'left'` | 侧边栏位于左侧或右侧 |
| `headerOffset` | `string` | `'0px'` | 吸顶侧边栏距离视口顶部的偏移量（如已有 `60px` 外部顶栏时传 `'60px'`） |
| `maxWidth` | `string` | `''` | 可选居中容器最大宽度（如 `'1440px'`） |
| `minHeight` | `string` | `''` | 容器最小高度（如 `'calc(100vh - 60px)'`） |
| `stickyHeader` | `boolean` | `true` | 是否开启顶部栏吸顶 |
| `stickySider` | `boolean` | `true` | 是否开启侧边栏吸顶 |
| `bordered` | `boolean` | `true` | 是否渲染区域之间的 `1px` 发丝分割线 |
| `hideSiderOnMobile` | `boolean` | `false` | 窄屏（`<= 960px`）自动隐藏静态侧边栏，便于改为抽屉唤出 |
| `siderAriaLabel` | `string` | `'侧边导航'` | 侧边栏 `<aside>` 的无障碍区域名称 |
| `siderPersistKey` | `string` | `''` | 侧边栏跨页滚动记忆键名（非空时输出同步首帧前恢复脚本并固定侧栏 View Transition，为空时严格 0 B JS） |
| `headerTransitionName` | `string` | `''` | 顶栏自定义 `view-transition-name` 标识（非空时在多页跳转期间固定吸顶顶栏避免交叉淡入闪烁） |

## Slots

| 插槽名 | 说明 |
| :--- | :--- |
| `#header` | 顶部导航区域（不传时自动隐藏） |
| `#sider-header` | 侧边栏顶部固定非滚动区（位于内置 `LuScrollbar` 上方，不传时自动隐藏） |
| `#sider` | 左侧或右侧边栏主体滚动区（默认内置 `LuScrollbar` 细滚动条；与 `#sider-header` 均为空时整列自动隐藏） |
| `#default` | 主体内容区域 |
| `#footer` | 底部页脚区域（不传时自动隐藏） |
