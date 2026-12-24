# Changelog

## [0.7.1](https://github.com/bosens-China/lulu-static/compare/v0.7.0...v0.7.1) (2026-12-24)


### Bug Fixes

* **deps:** upgrade vite-plugin-vue-static to 0.20.0 with TS 7.1 Content Mapper and Oxlint ([1a88722](https://github.com/bosens-China/lulu-static/commit/1a887227349e6c678a6fc6595e237a966cf1ab66))

## [0.7.0](https://github.com/bosens-China/lulu-static/compare/v0.6.0...v0.7.0) (2026-12-23)


### Features

* **lulu:** add plain editorial appearance variants to LuStatistic, LuSteps, and LuTimeline ([db93522](https://github.com/bosens-China/lulu-static/commit/db935227e274fddbb45bd883fdb33e8f4d5834d9))

## [0.6.0](https://github.com/bosens-China/lulu-static/compare/v0.5.0...v0.6.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* **lulu:** Removed label, hint, error, luType, matchField, matchMessage, and patternMessage props from LuInput, LuSelect, and LuTextarea in favor of pure atomic controls with the new invalid prop wrapped inside LuFormItem and validated via LuForm :rules or :schema.

### Features

* **lulu:** add wheel zoom to LuImagePreview and toggleDark() to useTheme ([abcb962](https://github.com/bosens-China/lulu-static/commit/abcb9621a94bed6ac34054283d02e2ff05fe1767))
* **lulu:** adopt async-validator rules, Standard Schema, and form cascade on LuForm ([34d4587](https://github.com/bosens-China/lulu-static/commit/34d45871e97099610f241eb03754f40e84788ddd))


### Bug Fixes

* **lulu:** use system font stacks, fix xs avatar clipping, and unify API badge palette ([05020ce](https://github.com/bosens-China/lulu-static/commit/05020ce48ff548b6ac558be159bf880621c00b76))

## [0.5.0](https://github.com/bosens-China/lulu-static/compare/v0.4.1...v0.5.0) (2026-12-22)


### Features

* **lulu:** support usePage().headings in LuToc and document dual-flush theme watch guard ([b31c975](https://github.com/bosens-China/lulu-static/commit/b31c975770440d12f3d8cef6a695bcc24a1c8962))

## [0.4.1](https://github.com/bosens-China/lulu-static/compare/v0.4.0...v0.4.1) (2026-12-21)


### Bug Fixes

* **lulu:** build LuScrollbar into LuLayout and LuDrawer, fix header flicker, and widen peer range ([1735ae0](https://github.com/bosens-China/lulu-static/commit/1735ae0bc035dbe931f8e78794151cb647dece7c))

## [0.4.0](https://github.com/bosens-China/lulu-static/compare/v0.3.2...v0.4.0) (2026-12-21)


### Features

* **lulu:** expand to 54 components with prose.css, layout persistence, and subpaths ([bed85e7](https://github.com/bosens-China/lulu-static/commit/bed85e75cce52ed59996fa56c5f0704c59792f91))


### Performance Improvements

* **lulu:** eliminate double-data prop serialization and per-option JS variants ([461f285](https://github.com/bosens-China/lulu-static/commit/461f2857e3d61b836b34e55adc86e7726fa89773))

## [0.3.2](https://github.com/bosens-China/lulu-static/compare/v0.3.1...v0.3.2) (2026-12-20)


### Bug Fixes

* **lulu:** hide desktop keyboard hints in LuCommand footer on mobile and touch devices ([692c023](https://github.com/bosens-China/lulu-static/commit/692c023d504dccab449ac919923f9a2caf44254a))
* **lulu:** sync native input DOM state on initial hydration for LuRange and LuSwitch ([92a4960](https://github.com/bosens-China/lulu-static/commit/92a496095ed32d0f616a25d127bcef4e9408ad93))

## [0.3.1](https://github.com/bosens-China/lulu-static/compare/v0.3.0...v0.3.1) (2026-12-20)


### Bug Fixes

* **deps:** upgrade vite-plugin-vue-static to 0.11.0 and widen peer range ([3f6f931](https://github.com/bosens-China/lulu-static/commit/3f6f931aea93d2a8c6a55219c3798f3538058537))

## [0.3.0](https://github.com/bosens-China/lulu-static/compare/v0.2.0...v0.3.0) (2026-12-19)


### Features

* **lulu:** migrate components, composables, and Storybook to vite-plugin-vue-static imports ([081c4f4](https://github.com/bosens-China/lulu-static/commit/081c4f4170b7f2bef63bacd2987706402529fe7f))
