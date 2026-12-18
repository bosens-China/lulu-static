<script setup lang="ts">
const { size = 28 } = defineProps<{
  size?: number
}>()
</script>

<template>
  <svg
    class="brand-logo-svg"
    :width="size"
    :height="size"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="9" class="brand-logo-bg" />
    <path
      d="M18 6.5C18 6.5 27.5 16.4 27.5 22.3C27.5 27.55 23.25 31 18 31C12.75 31 8.5 27.55 8.5 22.3C8.5 16.4 18 6.5 18 6.5Z"
      fill="rgba(255, 255, 255, 0.22)"
    />
    <path
      d="M12.5 16.5L18 25.5L23.5 16.5"
      stroke="#ffffff"
      stroke-width="2.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle cx="18" cy="11.5" r="2" fill="#ffffff" />
  </svg>
</template>

<style scoped>
.brand-logo-svg {
  display: inline-block;
  flex-shrink: 0;
}

.brand-logo-bg {
  fill: var(--ui-blue, #2a80eb);
  transition: fill var(--ui-animate-time, 0.2s) ease;
}
</style>
