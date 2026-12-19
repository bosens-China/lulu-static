/**
 * Pure zero-runtime TypeScript types barrel for `@vue-static-template/lulu` (LuLu Static).
 *
 * Importing from `@vue-static-template/lulu/types` emits 0 B of JavaScript at build time,
 * never references `.vue` files (safe for standalone `tsc --noEmit` without `vue-tsc`),
 * and exposes shared primitives, config/theme types, composable types, utility
 * contracts, and component option/item interfaces in one place.
 */

import type { LuIconName } from './utils/icons.js'

export type LuSize = 'sm' | 'md' | 'lg'
export type LuSemanticVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger'

export type {
  LuBuiltinIconName,
  LuCustomIconName,
  LuCustomIconRegistry,
  LuIconDefinition,
  LuIconName,
} from './utils/icons.js'

export type {
  LuConfigDensity,
  LuConfigMotion,
  LuConfigOptions,
  LuConfigTheme,
} from './utils/config.js'

export type {
  LuThemeMode,
  LuThemePreset,
  ThemeConfig,
} from './utils/theme.js'

export type { LightTipType, LuLightTipVariant } from './utils/light-tip.js'

export type {
  LuTableColumn,
  PaginatedRowsResult,
  SortOrder,
  TableFilterSortOptions,
} from './utils/table.js'

export type {
  PaginatedSlice,
  PaginationItem,
  PaginationModel,
} from './utils/pagination.js'

export type {
  FieldValidationResult,
  FieldValidationRule,
  FormFieldValue,
  FormValidationResult,
} from './utils/validate.js'

export interface LuBreadcrumbItem {
  label: string
  href?: string
}

export interface LuCheckboxOption {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface LuRadioOption {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface LuSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface LuSegmentedOption {
  readonly value: string
  readonly label: string
  readonly icon?: LuIconName
  readonly disabled?: boolean
}

export interface LuDropItem {
  value: string
  label: string
  hint?: string
  disabled?: boolean
}

export interface LuTabItem {
  key: string
  label: string
  disabled?: boolean
}

export interface LuCommandItem {
  id: string
  title: string
  subtitle?: string
  group: string
  href?: string
  keywords?: string
}
