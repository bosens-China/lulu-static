<script setup lang="ts">
const {
  direction = 'horizontal',
  size,
  align,
  justify = 'start',
  wrap,
  block,
} = defineProps<{
  direction?: 'horizontal' | 'vertical'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number | string
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around'
  wrap?: boolean
  block?: boolean
}>()

defineSlots<{
  default?: () => unknown
}>()

const SIZE_TOKENS: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', string> = {
  xs: 'var(--ui-space-xs, 4px)',
  sm: 'var(--ui-space-sm, 8px)',
  md: 'var(--ui-space-md, var(--ui-space, 12px))',
  lg: 'var(--ui-space-lg, 18px)',
  xl: 'var(--ui-space-xl, 24px)',
}

const resolvedGap =
  size === undefined
    ? undefined
    : typeof size === 'number'
      ? `${size}px`
      : size in SIZE_TOKENS
        ? SIZE_TOKENS[size as keyof typeof SIZE_TOKENS]
        : size

const resolvedAlign = align ?? (direction === 'vertical' ? 'stretch' : 'center')
const resolvedWrap = wrap ?? direction === 'horizontal'
const resolvedBlock = block ?? direction === 'vertical'

const rootClasses = [
  'lu-space',
  `lu-space--${direction}`,
  `lu-space--align-${resolvedAlign}`,
  `lu-space--justify-${justify}`,
  resolvedWrap ? 'lu-space--wrap' : '',
  resolvedBlock ? 'lu-space--block' : '',
].filter(Boolean).join(' ')

const rootStyle = resolvedGap ? `gap: ${resolvedGap}` : undefined
</script>

<template>
  <div :class="rootClasses" :style="rootStyle">
    <slot />
  </div>
</template>

<style scoped>
.lu-space {
  display: inline-flex;
  gap: var(--ui-space, 12px);
}

.lu-space--block {
  display: flex;
  width: 100%;
}

.lu-space--horizontal {
  flex-direction: row;
}

.lu-space--vertical {
  flex-direction: column;
}

.lu-space--wrap {
  flex-wrap: wrap;
}

.lu-space--align-start { align-items: flex-start; }
.lu-space--align-center { align-items: center; }
.lu-space--align-end { align-items: flex-end; }
.lu-space--align-stretch { align-items: stretch; }
.lu-space--align-baseline { align-items: baseline; }

.lu-space--justify-start { justify-content: flex-start; }
.lu-space--justify-center { justify-content: center; }
.lu-space--justify-end { justify-content: flex-end; }
.lu-space--justify-between { justify-content: space-between; }
.lu-space--justify-around { justify-content: space-around; }
</style>
