---
slug: architecture
title: 架构与工程实践
group: 主题与架构
order: 6
summary: 了解 LuLu Static 的组件目录组织、零 VDOM 编译约束、文档自举方式与自动化测试体系。
---

## 设计原则

LuLu Static 采用贴近 Web 原生能力的架构方式，配合 `vite-plugin-vue-static` 的编译模型实现可维护的零 VDOM 组件库：

- **原生语义优先**：优先利用 `<details name>`、`<dialog>` Top Layer、原生 `<input>` 与 CSS 自定义属性实现折叠、弹窗、表单与主题继承，使大量基础和布局组件保持 0 B JS。
- **单一职责与按需拆分**：每个组件独立目录管理，仅通过 `package.json#exports` 暴露精确子路径，互不耦合。
- **文档即测试**：所有组件示例均为可独立编译的真实 `.vue` 文件，在文档站与 Storybook 中共同运行，避免示例与实现脱节。

## 目录组织

组件源码、交互演示、文档、单元测试与 Storybook 用例就近放在同一组件目录下：

```text
packages/lulu/src/
├── tokens.css                  # 全局与语义 CSS 设计令牌（亮暗双色）
├── types.ts                    # 零运行时公共 TypeScript 类型入口
├── composables/                # useTheme / useLightTip 共享组合式函数
├── utils/                      # 纯函数逻辑（配置、校验、表格、分页、图标等）
└── components/
    └── button/
        ├── LuButton.vue        # 组件 SFC 实现
        ├── LuButton.stories.ts # Storybook 11 用例
        ├── index.md            # :::demo 驱动的组件文档与 API 表
        └── demos/              # 可编译运行且源码高亮的示例 SFC
```

## 质量保障与 CI

仓库通过以下脚本与 GitHub Actions 工作流保障每次变更的质量：

```bash
pnpm run check      # vue-static check --full：路由类型生成 + 全站 SFC/链接/必填 Props 校验
pnpm run typecheck  # TS 7.1 Content Mapper 原生类型检查（tsc --noEmit --runExternalCode）
pnpm run lint       # Oxlint（含 vite-plugin-vue-static/oxlint 外部宏校验）
pnpm test           # node:test 单元测试 + 全部组件与指南文档完整性校验
pnpm run build      # 全站静态构建 + 0 B JS 基准页面断言
pnpm run verify     # 一键串联执行 check -> typecheck -> lint -> test -> build
```

- **代码检查（`ci.yml`）**：Push 与 PR 自动执行 `check`、`typecheck`、`lint`、`test` 与 `build`，并校验 `minimal-button.html` 不引入任何外部 JS 脚本。
- **文档部署（`deploy-docs.yml`）**：主分支更新后自动构建静态产物并发布至 GitHub Pages。

## 开源协议

本项目基于 **MIT License** 开源（© 2026 yliu）。欢迎通过 Issue 或 Pull Request 参与共建。
