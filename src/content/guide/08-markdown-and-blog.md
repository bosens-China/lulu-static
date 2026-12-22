---
slug: markdown-and-blog
title: Markdown 排版与博客建站
group: 内容与建站
order: 1
summary: 组合 LuProse、LuImage、LuCodeBlock、LuToc、LuPager 与 LuContainer/LuGrid，零 VDOM 快速搭建文档站、博客与产品官网。
---

从 `v0.3.2` 起，LuLu Static 扩充了 15 个面向 **内容排版、博客文档与营销官网** 的零 VDOM 组件，并将全部 54 个组件重新整理为 8 大分类（基础、布局、导航、表单、内容与文档、数据与营销、浮层、反馈）。本文演示如何用最少的客户端 JS 组装一套完整的内容站点。

## 1. 引入共享排版样式 `prose.css`

如果页面渲染 Markdown 转出的 HTML（如博客正文、更新日志或 API 文档），在页面或布局中引入一次 `@vue-static-template/lulu/prose.css`：

```ts
import '@vue-static-template/lulu/prose.css'
```

该样式表同时作用于 `.lu-prose` 与 `.md-prose`，内置以下能力且产出 **0 B JS**：

- 标题层级、锚点悬停显示与 `scroll-margin-top`（自动避开吸顶导航栏）；
- GFM 任务列表、Callout 提示块（`note` / `tip` / `warning` / `danger`）、脚注与原生 `<details>`；
- Shiki 双主题代码块与复制按钮样式；
- 普通数据表 H5 横向滚动 + 首列吸顶，以及 API 表自动卡片化（`.md-table--api`）。

## 2. 使用 `LuProse` 与 `LuImage` 增强阅读体验

- **纯静态排版**：默认 `<LuProse :html="articleHtml" />` 严格产出 **0 B JS**。
- **按需增强**：仅在需要代码块一键复制或正文图片点击放大时开启 `copyable` / `zoomable`，内部按需挂载轻量增强模块。
- **独立图片与灯箱**：博客封面与插图可使用 `<LuImage src="..." alt="..." :preview="true" caption="..." />`，底层基于原生 `<dialog>` 进入 Top Layer，支持 `Esc` 关闭与键盘可访问性。

```vue
<script setup lang="ts">
import LuProse from '@vue-static-template/lulu/LuProse.vue'
import LuImage from '@vue-static-template/lulu/LuImage.vue'
</script>

<template>
  <LuImage src="/cover.png" alt="架构示意图" caption="零 VDOM 编译流水线" :preview="true" />
  <LuProse :html="articleHtml" :copyable="true" :zoomable="true" />
</template>
```

## 3. 代码块与交互演示容器

- **`LuCodeBlock`**：支持 `title`、`lang`、`code`、`highlightedHtml`、`showHeader` 与 `copyable`。当 `showHeader="false"` 且 `copyable="false"` 时，构建期自动剪枝为 **0 B JS**。
- **`LuDemoBlock`**：用于文档站展示「预览舞台 + 复制/展开源码栏」，内置 Shiki 高亮与 `LuScrollbar` 横向滚动，已在本站全部组件文档页自举使用。

## 4. 文档导航：目录 `LuToc`、翻页 `LuPager` 与返回顶部 `LuBackTop`

典型文档 / 博客文章页的三件套：

```vue
<script setup lang="ts">
import LuMenu from '@vue-static-template/lulu/LuMenu.vue'
import LuToc from '@vue-static-template/lulu/LuToc.vue'
import LuPager from '@vue-static-template/lulu/LuPager.vue'
import LuBackTop from '@vue-static-template/lulu/LuBackTop.vue'
</script>

<template>
  <div class="doc-shell">
    <aside><LuMenu mode="vertical" :groups="menuGroups" aria-label="文档目录" /></aside>
    <article>
      <slot />
      <LuPager :prev="prevLink" :next="nextLink" prev-label="上一篇" next-label="下一篇" />
    </article>
    <LuToc :items="toc" title="本页目录" />
    <LuBackTop :visibility-height="360" />
  </div>
</template>
```

- `LuMenu` 与 `LuPager` 为纯静态 **0 B JS**，`LuPager` 的下一篇卡片默认挂载 `data-prerender="eager"`；
- `LuToc` 在桌面端吸顶并随滚动高亮（Scroll Spy），在窄屏下自动折叠为原生 `<details>` 目录栏；同时原生兼容 `vite-plugin-vue-static@0.15.0+` 的 `usePage().headings`（`{ id, text, depth }`），可直接写 `<LuToc :items="page.headings" />` 并通过 `minDepth` / `maxDepth` 控制收录层级；
- `LuBackTop` 遵循 `prefers-reduced-motion`，在滚动超过阈值后浮现。

## 5. 官网版心、网格与营销模块

构建产品官网或专题落地页时，推荐组合以下零 VDOM 布局与数据组件：

| 场景 | 推荐组件 | JS 开销 |
| :--- | :--- | :--- |
| 统一版心宽度与左右留白 | `LuContainer`（`sm` / `md` / `lg` / `xl` / `full`） | 0 B JS |
| 响应式多列或 `auto-fit` 卡片网格 | `LuGrid` | 0 B JS |
| 博客封面卡 / 整卡可点击特性卡 | `LuCard`（新增 `#cover`、`href`、`icon`、`badge`） | 0 B JS |
| 接入步骤 / 方案对比 / 更新日志 | `LuSteps`、`LuCompare`、`LuTimeline` | 0 B JS |
| 核心指标数字 / 合作伙伴滚动条 | `LuStatistic`、`LuMarquee` | 0 B JS |
| 特色内容滑动展示 | `LuCarousel`（原生 CSS Scroll Snap） | 轻交互 JS |

> 下一步：前往 [组件总览](../components/index.html) 查看「内容与文档」「数据与营销」「布局」「导航」分类下的全部交互演示与 API 表。
