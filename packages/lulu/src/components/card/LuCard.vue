<script setup lang="ts">
const {
  title = '',
  subtitle = '',
  padding = 'md',
  bordered = true,
  hoverable = false,
} = defineProps<{
  title?: string
  subtitle?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  bordered?: boolean
  hoverable?: boolean
}>()

defineSlots<{
  header?: () => unknown
  extra?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()
</script>

<template>
  <section
    class="lu-card"
    :class="[
      bordered ? 'lu-card--bordered' : 'lu-card--borderless',
      hoverable ? 'lu-card--hoverable' : '',
      `lu-card--pad-${padding}`,
    ]"
  >
    <header class="lu-card-header">
      <div class="lu-card-head-main"><slot name="header"><h3 v-if="title" class="lu-card-title">{{ title }}</h3><p v-if="subtitle" class="lu-card-subtitle">{{ subtitle }}</p></slot></div>
      <div class="lu-card-extra"><slot name="extra" /></div>
    </header>

    <div class="lu-card-body">
      <slot />
    </div>

    <footer class="lu-card-footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.lu-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--lu-card-radius, calc(var(--ui-radius, 4px) + 2px));
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  overflow: hidden;
  transition:
    border-color var(--ui-animate-time, 0.2s) ease,
    box-shadow var(--ui-animate-time, 0.2s) ease;
}

.lu-card--bordered {
  border: 1px solid var(--ui-border, #d0d0d5);
}

.lu-card--borderless {
  border: 0;
  background-color: var(--ui-light, #f7f9fa);
}

.lu-card--hoverable:hover {
  border-color: var(--ui-blue, #2a80eb);
  box-shadow: var(--ui-shadow-sm, 0 2px 8px rgba(15, 23, 42, 0.08));
}

.lu-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);

  &:has(> .lu-card-head-main:empty):has(> .lu-card-extra:empty) {
    display: none;
  }
}

.lu-card-head-main {
  min-width: 0;

  &:empty {
    display: none;
  }
}

.lu-card-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ui-heading, #1e2433);
}

.lu-card-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ui-gray, #767f90);
}

.lu-card-extra {
  margin-left: auto;

  &:empty {
    display: none;
  }
}

.lu-card-body {
  flex: 1 1 auto;
}

.lu-card--pad-none .lu-card-body {
  padding: 0;
}

.lu-card--pad-sm .lu-card-body {
  padding: var(--lu-card-padding, 14px 16px);
}

.lu-card--pad-md .lu-card-body {
  padding: var(--lu-card-padding, 20px);
}

.lu-card--pad-lg .lu-card-body {
  padding: var(--lu-card-padding, 26px 28px);
}

.lu-card-footer {
  padding: 12px 20px;
  border-top: 1px solid var(--ui-light-border, #ededef);
  background-color: var(--ui-light, #f7f9fa);
  font-size: 13px;
  color: var(--ui-gray, #767f90);

  &:empty {
    display: none;
  }
}
</style>
