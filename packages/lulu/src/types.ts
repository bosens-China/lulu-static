/**
 * Pure zero-runtime TypeScript types barrel for `@vue-static-template/lulu` (LuLu Static).
 *
 * Importing from `@vue-static-template/lulu/types` emits 0 B of JavaScript at build time
 * and exposes shared primitives, config/theme types, composable types, utility
 * contracts, and component option/item interfaces in one place.
 */

export type LuSize = 'sm' | 'md' | 'lg'
export type LuSemanticVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger'

export type {
  LuBuiltinIconName,
  LuCustomIconName,
  LuCustomIconRegistry,
  LuIconDefinition,
  LuIconName,
} from './utils/icons'

export type {
  LuConfigDensity,
  LuConfigMotion,
  LuConfigOptions,
  LuConfigTheme,
} from './utils/config'

export type {
  LuThemeMode,
  LuThemePreset,
  ThemeConfig,
} from './utils/theme'

export type { LuLightTipVariant } from './composables/useLightTip'

export type {
  LuTableColumn,
  PaginatedRowsResult,
  SortOrder,
  TableFilterSortOptions,
} from './utils/table'

export type {
  PaginatedSlice,
  PaginationItem,
  PaginationModel,
} from './utils/pagination'

export type {
  FieldValidationResult,
  FieldValidationRule,
  FormFieldValue,
  FormValidationResult,
} from './utils/validate'

export type { LuBreadcrumbItem } from './components/breadcrumb/LuBreadcrumb.vue'
export type { LuCheckboxOption } from './components/checkbox/LuCheckbox.vue'
export type { LuRadioOption } from './components/radio/LuRadio.vue'
export type { LuSelectOption } from './components/select/LuSelect.vue'
export type { LuSegmentedOption } from './components/segmented/LuSegmented.vue'
export type { LuDropItem } from './components/drop/LuDrop.vue'
export type { LuTabItem } from './components/tab/LuTab.vue'
export type { LuCommandItem } from './components/command/LuCommand.vue'
