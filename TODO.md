# 项目待办清单（TODO）

## 待完成（未完成）

- [ ] **发布 `@vue-static-template/lulu`（LuLu Static）至 npm Registry**
  - 已完成 npm 组织 Scope 迁移（`publishConfig.access = "public"`），发布前可通过 `pnpm pack --dry-run` 复核产物清单。
  - 已完成 `package.json` 的 `exports`、`files`、`license: "MIT"` 与 `author: "yliu"` 配置。
  - 发布前核对项：
    1. ~~将文档/工具专用依赖迁移至 `devDependencies`，确保仅保留组件库必要的 `peerDependencies`（`vite-plugin-vue-static` / `vue`）。~~（已完成）
    2. ~~补充打包发版校验（`pnpm pack --dry-run` 检查产物清单）。~~（已完成）
    3. 配置 npm provenance / Release Tag 自动化发布工作流并执行首次 `pnpm publish`。
- [ ] **跟踪 `vite-plugin-vue-static` 上游后续优化（0.4.3 审查发现）**
  - `[V043-01]`：待上游在 `resolvePageComponentVariants` 剥离单页内预哈希后缀（`-[0-9a-f]{8}`）后，复测 `components/lu-drawer.html` 是否消除 4 份级联重复脚本。
  - `[V043-02]`：待上游明确支持或拦截自定义组件上的 `v-model="val"`（避免静默丢弃绑定）后，补充回归用例。
  - `[V043-03]`：跟踪 `SiteCompileSession` 跨页 CSS 解析缓存优化，关注 50 页构建耗时变化。

## 已完成

- [x] 升级至 `vite-plugin-vue-static@0.4.3`，回归验证 `[V042-01]`（恢复 `LuSegmented` `'update:modelValue'` 事件）与 `[V041-05]`（静态 `LuTable` 剪枝至 0 B JS）全部通过
- [x] 39 个 LuLu Edge 组件落地与 7 大分类校准，全站文档自举
- [x] 独立「指南」板块（6 篇：快速上手 / 按需与零 JS / 主题切换 / 定制主题 / 全局配置 / 自举架构）
- [x] H5 移动端目录吸顶抽屉优化与页脚精简
- [x] 默认 `auto`（跟随系统）三态主题与 `monitor` 图标支持
- [x] MIT 开源协议（`Copyright (c) 2026 yliu`）、GitHub Actions（CI 检查 + Pages 部署）与 `AGENTS.md` 协作规范
