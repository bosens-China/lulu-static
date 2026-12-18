<script setup lang="ts">
import {
  serializeConfigStyle,
  type LuConfigDensity,
  type LuConfigMotion,
  type LuConfigTheme,
} from '../../utils/config'

const {
  theme = 'inherit',
  size,
  primaryColor = '',
  primaryHoverColor = '',
  successColor = '',
  warningColor = '',
  dangerColor = '',
  radius,
  componentHeight,
  fontSize,
  space,
  motion,
  scrollbarSize,
  zIndex,
  tokens,
  surface = false,
  tag = 'div',
} = defineProps<{
  theme?: LuConfigTheme
  size?: LuConfigDensity
  primaryColor?: string
  primaryHoverColor?: string
  successColor?: string
  warningColor?: string
  dangerColor?: string
  radius?: number | string
  componentHeight?: number | string
  fontSize?: number | string
  space?: number | string
  motion?: LuConfigMotion
  scrollbarSize?: number | string
  zIndex?: number
  tokens?: Record<string, string | number>
  surface?: boolean
  tag?: 'div' | 'section'
}>()

defineSlots<{
  default?: () => unknown
}>()

const dataTheme = theme === 'inherit' ? undefined : theme
const inlineStyle = serializeConfigStyle({
  theme,
  size,
  primaryColor: primaryColor || undefined,
  primaryHoverColor: primaryHoverColor || undefined,
  successColor: successColor || undefined,
  warningColor: warningColor || undefined,
  dangerColor: dangerColor || undefined,
  radius,
  componentHeight,
  fontSize,
  space,
  motion,
  scrollbarSize,
  zIndex,
  tokens,
})
const rootClass =
  surface || theme !== 'inherit'
    ? 'lu-config-provider lu-config-provider--surface'
    : 'lu-config-provider'
</script>

<template>
  <section
    v-if="tag === 'section'"
    :class="rootClass"
    :data-lu-theme="dataTheme"
    :style="inlineStyle"
  >
    <slot />
  </section>
  <div
    v-else
    :class="rootClass"
    :data-lu-theme="dataTheme"
    :style="inlineStyle"
  >
    <slot />
  </div>
</template>

<style scoped>
.lu-config-provider {
  display: block;
}

.lu-config-provider--surface {
  background-color: var(--ui-page-bg, #ffffff);
  color: var(--ui-dark, #4c5161);
}
</style>
