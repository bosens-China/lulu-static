---
slug: ai-integration
title: 接入 AI
group: 主题与架构
order: 7
summary: 通过内置 Agent Skill 与线上 llms.txt 索引，让 AI 编程助手按需读取最新组件文档与零 VDOM 编写约束。
---

## 概述

LuLu Static 为 AI 编程助手（Cursor、Claude Code、Codex、Antigravity 等）提供了两层即开即用的接入能力：

1. **内置 Agent Skill**：仓库内自带 `skills/lulu-static/SKILL.md`，不冗余复制本地文档副本，而是引导 AI 按需抓取线上最新文档。
2. **标准 `llms.txt` 端点**：文档站构建期自动输出 `llms.txt` 索引、`llms-full.txt` 全站单文件以及每篇指南和组件的纯 Markdown 版本（示例已自动展开为可运行 Vue SFC 源码），避免 AI 解析 HTML 噪声。

## 安装内置 Skill

使用开放 Agent Skills CLI 一键从仓库安装：

```bash
npx skills add bosens-China/lulu-static
```

如需全局安装到用户目录并跳过交互确认：

```bash
npx skills add bosens-China/lulu-static -g -y
```

如果使用 `skilld` 等兼容 Open Agent Skills 目录规范的工具，同样可直接指向仓库 `bosens-China/lulu-static`（内置路径为 `skills/lulu-static/SKILL.md`）。

> 建议同时安装上游编译器的 Skill 或配合其文档索引 `https://bosens-china.github.io/Vue-static-template/llms.txt`，让 AI 同时掌握 `vite-plugin-vue-static` 的路由、布局与编译语法。

## 线上 `llms.txt` 与 Markdown 端点

无需额外配置，AI 工具或文档检索工具可直接读取以下静态地址：

| 端点 | 地址 | 适用场景 |
| :--- | :--- | :--- |
| 轻量索引 | `https://bosens-china.github.io/lulu-static/llms.txt` | 默认入口，列出全部指南与 51 篇组件文档（覆盖 54 个导出组件）的简介和 Markdown 地址 |
| 完整单文件 | `https://bosens-china.github.io/lulu-static/llms-full.txt` | 需要一次性通览全站所有指南与组件 API 时读取 |
| 单篇指南 Markdown | `https://bosens-china.github.io/lulu-static/llms/guide/<slug>.md` | 按需查阅单篇使用指南（如 `getting-started.md`、`theming.md`） |
| 单篇组件 Markdown | `https://bosens-china.github.io/lulu-static/llms/components/<slug>.md` | 按需查阅单个组件的示例源码、Props、Events、Slots 与 CSS Tokens（如 `lu-button.md`） |

## 推荐配合方式

- **按需查阅**：让 AI 先读取 `llms.txt`，定位到当前任务涉及的 1–3 个组件 `.md` 地址后再抓取阅读，既节省上下文 Token，又能确保参数名与最新版本一致。
- **在对话中直接引用**：未安装 Skill 时，也可以在提示词里附上链接：

```text
请先阅读 https://bosens-china.github.io/lulu-static/llms.txt 索引，
再按需读取涉及组件的 Markdown 文档，使用 @vue-static-template/lulu 编写页面。
```
