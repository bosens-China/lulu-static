---
name: lulu-release-verify
description: >-
  Run full pre-release, post-refactor, or post-compiler-upgrade verification for
  LuLu Static (@vue-static-template/lulu): pnpm 12 lockfile updates, verify
  (check, TS 7.1 typecheck, Oxlint, tests, 64-page build), 8-point dist/ asset
  audit, pnpm pack dry-run, and headless Edge/Chrome CLI visual screenshot
  inspection when interactive Chrome remote debugging is unavailable.
---

# LuLu Release & Upgrade Verification

Use this workflow after upgrading `vite-plugin-vue-static`, completing a major component/docs refactor, or preparing an npm publish / GitHub Pages deployment.

## 1. Upgrade Upstream Compiler (pnpm 12)

If upgrading to a freshly published `vite-plugin-vue-static` / `@vue-static-template/core` version:

1. Update the version in `package.json` (`devDependencies` and `peerDependencies` if needed).
2. Update matching entries in `pnpm-workspace.yaml` under `minimumReleaseAgeExclude`.
3. Re-resolve `pnpm-lock.yaml` cleanly (`Remove-Item pnpm-lock.yaml; pnpm install`), then verify `pnpm install --frozen-lockfile`.

## 2. Standard Verification Suite

Run `pnpm run verify` (and `pnpm pack --dry-run`) and require exit code 0 for every check:

1. `pnpm run check` (`vue-static check --full`, also generates `.vue-static/routes.d.ts`)
2. `pnpm run typecheck` (TS 7.1 Content Mapper: `tsc --noEmit --runExternalCode`, zero `vue-tsc`)
3. `pnpm run lint` (`oxlint .`, including `vite-plugin-vue-static/oxlint` external macro rules)
4. `pnpm test`
5. `pnpm run build` (verify all 64 static HTML pages build cleanly)
6. `pnpm pack --dry-run` (verify 0 demos/stories/tests/component-md leaked and every `package.json#exports` target exists)

## 3. Automated `dist/` 8-Point Artifact Audit

Verify all 8 invariants against built `dist/`:

1. **0 B JS baseline**: `dist/minimal-button.html` has strictly `0` external `<script src=...>`; pure-static components (`LuContainer`/`LuGrid`/`LuCard`/`LuMenu`/`LuPager`/`LuSteps`/`LuCompare`/`LuTimeline`/`LuStatistic`/`LuMarquee`, etc.), static `LuProse`/`LuImage`, non-indeterminate `LuCheckbox`, non-paged `LuTable`, and headerless `LuCodeBlock` emit 0 JS.
2. **Zero broken references**: 0 broken internal HTML `href`/`src`, 0 broken `#anchor` IDs (including TOC), and 0 broken top-level JS ESM `import` paths.
3. **Zero orphaned assets**: every file under `dist/assets/` is reachable from built HTML/JS.
4. **Zero duplicate files**: 0 SHA-256 identical file pairs across `dist/assets/js/` and `dist/assets/css/`.
5. **CSS hygiene**: 0 raw `:deep(` and 0 unresolved `@import` in `dist/assets/css/` (including `@vue-static-template/lulu/prose.css`).
6. **Demo copyability**: 0 internal relative imports (`from './'` or `from '../'`) inside `packages/lulu/src/components/*/demos/*.vue`.
7. **Line-count redline**: every source file under `src/` and `packages/lulu/src/` is `<= 400` lines.
8. **GitHub Pages relative paths**: built `dist/index.html` asset links use relative `./assets/...` paths.

## 4. Headless CLI Visual Screenshot Fallback (Windows)

When interactive Chrome DevTools remote debugging (`chrome://inspect/#remote-debugging`) is unavailable, serve `dist/` locally (`pnpm run preview -- --port 4175 --host 127.0.0.1`) and capture screenshots via installed Edge/Chrome headless CLI into the scratch directory, then inspect the PNGs with `read_file`:

- **Always use `Start-Process -Wait -PassThru`** in PowerShell (invoking `& msedge.exe` directly returns asynchronously before the PNG is written).
- **Always pass `--user-data-dir=<fresh scratch dir>`** and **`--force-device-scale-factor=1`** to avoid profile lock conflicts and Windows DPI scaling distortion.
- **Avoid Windows 500px min-window clipping**: use `--window-size=520,844` (or full-height `--window-size=520,2800`) for H5 visual inspection instead of `390,844` on desktop Windows Chromium/Edge.
- **Avoid `#hash` blank screenshots**: capture full-height pages without URL `#hash` fragments (e.g., `--window-size=520,2800`) to inspect below-the-fold API cards and comparison tables.
- Stop the preview server daemon once inspection completes.
