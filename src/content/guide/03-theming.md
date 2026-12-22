---
slug: theming
title: 主题切换与暗黑模式
group: 主题与架构
order: 3
summary: 使用默认 auto（跟随系统）三态主题模型、useTheme() 组合式函数与首屏防闪烁脚本管理亮暗切换。
---

## 三态主题模式

LuLu Static 内置 `useTheme()` 组合式函数，默认使用 **`auto`（跟随系统）** 模式，支持三种状态：

1. **`auto`（默认）**：跟随操作系统 `prefers-color-scheme: dark`，并在系统深浅色变化时实时同步。
2. **`light`**：浅色模式，基于 LuLu Edge 清爽高对比度基调。
3. **`dark`**：深色模式，基于中性黑表面层级（`#09090b` 画布 / `#111113` 浮层 / `#27272a` 描边）。

主题状态会同时同步到 `<html>` 的 `class="dark"`、`data-theme`、`data-lu-theme` 与 `data-theme-mode` 属性，并持久化在 `localStorage` 的 `lulu-theme-mode` 键下。

## 首屏防闪烁（No-FOUC）脚本

在静态多页站点中，为避免页面刷新或跳转时先渲染浅色再切换到深色，建议在 `index.html` 的 `<head>` 内加入一段同步初始化脚本，在首次绘制前恢复主题属性：

```html
<script>
  ;(function () {
    try {
      var saved = localStorage.getItem('lulu-theme-mode')
      var mode = saved === 'light' || saved === 'dark' || saved === 'auto' ? saved : 'auto'
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      var isDark = mode === 'dark' || (mode === 'auto' && prefersDark)
      var effective = isDark ? 'dark' : 'light'
      document.documentElement.dataset.themeMode = mode
      document.documentElement.dataset.theme = effective
      document.documentElement.dataset.luTheme = effective
      document.documentElement.classList.toggle('dark', isDark)
    } catch (e) {}
  })()
</script>
```

## 使用 `useTheme()` 编程控制

`useTheme()` 会被编译为单一共享模块，在同页多组件与跨标签页间自动保持状态同步；类型可直接从 `@vue-static-template/lulu/types` 导入：

```vue
<script setup lang="ts">
import { useTheme } from '@vue-static-template/lulu/composables/useTheme'
import type { LuThemeMode } from '@vue-static-template/lulu/types'

const { mode, isDark, setMode, toggleDark, toggleMode, selectPreset, setRadius, resetTheme } = useTheme()

function switchMode(next: LuThemeMode) {
  setMode(next)
}
</script>

<template>
  <!-- 单按钮日/月图标切换：即使当前处于 auto，首击也立即翻转亮暗 -->
  <button type="button" @click="toggleDark">切换亮暗（当前：{{ isDark ? '深色' : '浅色' }}）</button>
  <!-- 三态按钮或设置面板：按 auto → light → dark 循环 -->
  <button type="button" @click="toggleMode">当前模式：{{ mode }}</button>
  <button type="button" @click="switchMode('auto')">跟随系统</button>
</template>
```

### 常用返回值

| 名称 | 类型 | 说明 |
| :--- | :--- | :--- |
| `mode` | `Ref<LuThemeMode>` | 当前主题模式（`'auto' \| 'light' \| 'dark'`） |
| `isDark` | `ComputedRef<boolean>` | 当前实际生效是否为暗黑模式 |
| `setMode` | `(next: LuThemeMode) => void` | 切换至指定主题模式 |
| `toggleDark` | `() => void` | 按当前视觉状态立即翻转 `light ↔ dark`（即使初始为 `auto`，首次点击也能立刻切换；适合单个太阳/月亮图标按钮） |
| `toggleMode` | `() => void` | 按 `auto → light → dark` 三态循环切换（适合带跟随系统/浅色/深色图标的三态按钮或设置抽屉） |
| `selectPreset` | `(presetId: string) => void` | 应用内置品牌色预设 |
| `setRadius` | `(px: number) => void` | 动态调整全局圆角 `--ui-radius` |
| `resetTheme` | `() => void` | 清除自定义覆盖并恢复默认 `auto` 模式 |

## 延伸阅读

- 如需修改品牌主色、圆角或组件级样式变量，请参阅 [定制主题](./custom-theme.html)。
- 如需在局部容器内强制亮/暗模式或覆写令牌，请参阅 [全局配置与局部覆盖](./config-provider.html)。
