# 项目待办清单（TODO）

## 待完成（未完成）

- 暂无阻塞项（后续演进按上游 `vite-plugin-vue-static` 新版本与组件需求持续迭代）。

## 已完成

- [x] **发布 `@vue-static-template/lulu`（LuLu Static）至 npm Registry（`v0.7.0`+）**
  - 已完成 npm 组织 Scope 配置（`publishConfig.access = "public"`）、`exports` / `files` 精简、`peerDependencies` 清理及 GitHub Actions OIDC Trusted Publishing 自动发版流水线并完成线上发布。
- [x] 升级至 `vite-plugin-vue-static@0.20.0` + `@vue-static-template/core@0.20.0`，迁移至 TypeScript 7.1 Content Mapper（`tsc --noEmit --runExternalCode`，零 `vue-tsc`）与 Oxlint（含 `vite-plugin-vue-static/oxlint` 外部宏规则），验证 `0.16.0` 的 `LuButton` 响应式 `:icon` 缺导 `resolveIconMeta` 缺陷已在 `0.20.0` 闭环修复
- [x] 升级至 `vite-plugin-vue-static@0.11.0`，同步 `peerDependencies`（`^0.7.0 || ^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0`）与 `vite >= 8.4.0`，验证生产 CSS 合并（每页 2 个 `<link>`）、确定性可读命名、全站 6.66s 构建与 8 维产物审计通过
- [x] 上游 `[V043-01]` / `[V043-02]` / `[V043-03]` 与 `[V061-01]` 历史问题全部在 `0.6.1`–`0.11.0` 完成闭环验证
- [x] 升级至 `vite-plugin-vue-static@0.4.3`，回归验证 `[V042-01]`（恢复 `LuSegmented` `'update:modelValue'` 事件）与 `[V041-05]`（静态 `LuTable` 剪枝至 0 B JS）全部通过
- [x] 39 个 LuLu Edge 组件落地与 7 大分类校准，全站文档自举
- [x] 独立「指南」板块（6 篇：快速上手 / 按需与零 JS / 主题切换 / 定制主题 / 全局配置 / 自举架构）
- [x] H5 移动端目录吸顶抽屉优化与页脚精简
- [x] 默认 `auto`（跟随系统）三态主题与 `monitor` 图标支持
- [x] MIT 开源协议（`Copyright (c) 2026 yliu`）、GitHub Actions（CI 检查 + Pages 部署）与 `AGENTS.md` 协作规范
