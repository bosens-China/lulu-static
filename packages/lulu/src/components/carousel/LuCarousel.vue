<script setup lang="ts">
import { computed, ref, useTemplateRef, watchEffect } from 'vite-plugin-vue-static'
import LuIcon from '../icon/LuIcon.vue'

export interface LuCarouselSlide {
  readonly title?: string
  readonly description?: string
  readonly badge?: string
  readonly image?: string
  readonly alt?: string
  readonly href?: string
  readonly meta?: string
}

const {
  slides = [],
  itemsPerView = 1,
  arrows = true,
  dots = true,
  gap = 16,
  loop = false,
  autoplay = 0,
  ariaLabel = '内容轮播',
} = defineProps<{
  slides?: readonly LuCarouselSlide[]
  itemsPerView?: 1 | 2 | 3
  arrows?: boolean
  dots?: boolean
  gap?: number
  loop?: boolean
  autoplay?: number
  ariaLabel?: string
}>()

defineSlots<{ default?: () => unknown }>()

const trackEl = useTemplateRef<HTMLDivElement>('trackRef')
const activeIndex = ref(0)
const totalDots = ref(1)
const paused = ref(false)
const atStart = ref(true)
const atEnd = ref(false)
const dotIndices = computed(() => Array.from({ length: Math.max(1, totalDots.value) }, (_, i) => i))

function reducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

function getStepWidth(track: HTMLElement): { step: number; count: number; maxScroll: number } {
  const els = Array.from(track.children).filter((el): el is HTMLElement => el instanceof HTMLElement)
  const step = els.length >= 2 && els[1].offsetLeft > els[0].offsetLeft
    ? els[1].offsetLeft - els[0].offsetLeft
    : els[0]?.offsetWidth || track.clientWidth || 1
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
  const count = maxScroll <= 2 ? 1 : Math.max(1, Math.min(els.length, Math.round(maxScroll / step) + 1))
  return { step, count, maxScroll }
}

function syncMetrics() {
  const track = trackEl.value
  if (!track) return
  const { step, count, maxScroll } = getStepWidth(track)
  totalDots.value = count
  activeIndex.value = maxScroll <= 2 ? 0 : Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / step)))
  atStart.value = track.scrollLeft <= 2
  atEnd.value = track.scrollLeft >= maxScroll - 2
}

function scrollToIndex(index: number) {
  const track = trackEl.value
  if (!track) return
  const { step, count, maxScroll } = getStepWidth(track)
  const next = loop ? ((index % count) + count) % count : Math.min(count - 1, Math.max(0, index))
  activeIndex.value = next
  track.scrollTo({
    left: next === count - 1 ? maxScroll : Math.min(maxScroll, next * step),
    behavior: reducedMotion() ? 'auto' : 'smooth',
  })
}

function handlePrev() {
  if (loop || !atStart.value) scrollToIndex(activeIndex.value - 1)
}

function handleNext() {
  if (loop || !atEnd.value) scrollToIndex(activeIndex.value + 1)
}

function handlePause() {
  paused.value = true
}

function handleResume() {
  paused.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') { event.preventDefault(); handlePrev() }
  else if (event.key === 'ArrowRight') { event.preventDefault(); handleNext() }
  else if (event.key === 'Home') { event.preventDefault(); scrollToIndex(0) }
  else if (event.key === 'End') { event.preventDefault(); scrollToIndex(totalDots.value - 1) }
}

watchEffect((onCleanup) => {
  const track = trackEl.value
  if (!track) return
  let rafId = 0
  // Defer initial sync so template effects finish hydrating before totalDots mutates.
  let initRafId = window.requestAnimationFrame(() => {
    initRafId = 0
    syncMetrics()
  })
  const onScroll = () => {
    if (rafId) return
    rafId = window.requestAnimationFrame(() => { rafId = 0; syncMetrics() })
  }
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(syncMetrics) : null
  ro?.observe(track)
  track.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', syncMetrics, { passive: true })
  onCleanup(() => {
    ro?.disconnect()
    track.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', syncMetrics)
    if (initRafId) window.cancelAnimationFrame(initRafId)
    if (rafId) window.cancelAnimationFrame(rafId)
  })
})

watchEffect((onCleanup) => {
  if (!autoplay || autoplay <= 0 || paused.value || reducedMotion()) return
  const timer = window.setInterval(() => {
    if (totalDots.value > 1) scrollToIndex(atEnd.value && !loop ? 0 : activeIndex.value + 1)
  }, autoplay)
  onCleanup(() => window.clearInterval(timer))
})
</script>

<template>
  <div
    class="lu-carousel"
    :style="`--_car-cols: ${itemsPerView}; --_car-gap: ${gap}px;`"
    role="region"
    aria-roledescription="carousel"
    :aria-label="ariaLabel"
    @pointerenter="handlePause"
    @pointerleave="handleResume"
    @focusin="handlePause"
    @focusout="handleResume"
    @keydown="handleKeydown"
  >
    <div class="lu-carousel-stage" :class="arrows ? 'lu-carousel-stage--with-arrows' : ''">
      <div ref="trackRef" class="lu-carousel-track" tabindex="0">
        <template v-if="slides.length > 0">
          <article v-for="slide in slides" class="lu-carousel-slide">
            <img v-if="slide.image" :src="slide.image" :alt="slide.alt ?? slide.title ?? ''" class="lu-carousel-img" loading="lazy" />
            <div class="lu-carousel-body">
              <div v-if="slide.badge || slide.meta" class="lu-carousel-meta">
                <span v-if="slide.badge" class="lu-carousel-badge">{{ slide.badge }}</span>
                <span v-if="slide.meta" class="lu-carousel-meta-text">{{ slide.meta }}</span>
              </div>
              <a v-if="slide.href && slide.title" :href="slide.href" class="lu-carousel-title lu-carousel-title--link">{{ slide.title }}</a>
              <h3 v-else-if="slide.title" class="lu-carousel-title">{{ slide.title }}</h3>
              <p v-if="slide.description" class="lu-carousel-desc">{{ slide.description }}</p>
            </div>
          </article>
        </template>
        <slot v-else />
      </div>

      <button
        v-if="arrows"
        type="button"
        class="lu-carousel-arrow lu-carousel-arrow--prev"
        aria-label="上一项"
        :disabled="!loop && atStart"
        @click="handlePrev"
      >
        <LuIcon name="chevron-left" :size="18" />
      </button>
      <button
        v-if="arrows"
        type="button"
        class="lu-carousel-arrow lu-carousel-arrow--next"
        aria-label="下一项"
        :disabled="!loop && atEnd"
        @click="handleNext"
      >
        <LuIcon name="chevron-right" :size="18" />
      </button>

      <div class="lu-carousel-dots-slot">
        <div v-if="dots && totalDots > 1" class="lu-carousel-dots" role="tablist" aria-label="轮播指示器">
          <button
            v-for="dotIdx in dotIndices"
            type="button"
            role="tab"
            class="lu-carousel-dot"
            :class="activeIndex === dotIdx ? 'lu-carousel-dot--active' : ''"
            :aria-selected="activeIndex === dotIdx ? 'true' : 'false'"
            :aria-label="`切换到第 ${dotIdx + 1} 项`"
            @click="scrollToIndex(dotIdx)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lu-carousel {
  --_car-cols: 1;
  --_car-gap: 16px;
  width: 100%;
  min-width: 0;
}

.lu-carousel-stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "track"
    "dots";
  align-items: center;
  row-gap: 12px;
  min-width: 0;
}

.lu-carousel-stage--with-arrows {
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-areas:
    "prev track next"
    "dots dots dots";
  column-gap: 10px;
}

.lu-carousel-track {
  grid-area: track;
  display: flex;
  gap: var(--_car-gap);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  min-width: 0;

  &::-webkit-scrollbar { display: none; }
  &:focus-visible { outline: 2px solid var(--ui-blue, #2a80eb); outline-offset: 2px; border-radius: calc(var(--ui-radius, 4px) + 6px); }
}

.lu-carousel-track > :deep(*) {
  flex: 0 0 calc((100% - (var(--_car-cols) - 1) * var(--_car-gap)) / var(--_car-cols));
  min-width: 0;
  scroll-snap-align: start;
}

.lu-carousel-slide {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--lu-carousel-radius, calc(var(--ui-radius, 4px) + 6px));
  background-color: var(--ui-white, #ffffff);
  overflow: hidden;
}

.lu-carousel-img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
.lu-carousel-body { display: flex; flex-direction: column; gap: 6px; padding: 18px 20px; }
.lu-carousel-meta { display: flex; align-items: center; gap: 8px; }

.lu-carousel-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  color: var(--ui-dark-blue, #0057c3);
  background-color: color-mix(in srgb, var(--ui-blue, #2a80eb) 12%, transparent);
}

.lu-carousel-meta-text { font-size: 12px; color: var(--ui-gray, #767f90); }
.lu-carousel-title { margin: 0; font-size: 16px; font-weight: 650; line-height: 1.4; color: var(--ui-heading, #1e2433); }
.lu-carousel-title--link { text-decoration: none; &:hover { color: var(--ui-blue, #2a80eb); } }
.lu-carousel-desc { margin: 0; font-size: 13.5px; line-height: 1.65; color: var(--ui-gray, #767f90); }

.lu-carousel-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: 999px;
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-heading, #1e2433);
  box-shadow: var(--ui-shadow-sm, 0 2px 8px rgba(9, 9, 11, 0.06));
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color var(--ui-animate-time, 0.2s) ease, color var(--ui-animate-time, 0.2s) ease, opacity var(--ui-animate-time, 0.2s) ease;

  &:hover:not(:disabled) { border-color: var(--ui-blue, #2a80eb); color: var(--ui-blue, #2a80eb); }
  &:focus-visible { outline: 2px solid var(--ui-blue, #2a80eb); outline-offset: 2px; }
  &:disabled { opacity: 0.35; cursor: not-allowed; }
}

.lu-carousel-arrow--prev { grid-area: prev; }
.lu-carousel-arrow--next { grid-area: next; }
.lu-carousel-dots-slot { grid-area: dots; display: flex; align-items: center; justify-content: center; min-height: 8px; }
.lu-carousel-dots-slot:empty { display: none; }
.lu-carousel-dots { display: flex; align-items: center; justify-content: center; gap: 8px; }

.lu-carousel-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background-color: var(--ui-border, #d0d0d5);
  cursor: pointer;
  transition: width var(--ui-animate-time, 0.2s) ease, background-color var(--ui-animate-time, 0.2s) ease;

  &:hover { background-color: var(--ui-dark-gray, #a2a9b6); }
  &:focus-visible { outline: 2px solid var(--ui-blue, #2a80eb); outline-offset: 2px; }
}

.lu-carousel-dot--active { width: 22px; background-color: var(--ui-blue, #2a80eb); }

@media (max-width: 720px) {
  .lu-carousel { --_car-cols: 1 !important; }
  .lu-carousel-stage--with-arrows {
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      "track track track"
      "prev dots next";
    column-gap: 12px;
  }
  .lu-carousel-arrow { width: 32px; height: 32px; }
}

@media (prefers-reduced-motion: reduce) {
  .lu-carousel-track { scroll-behavior: auto; }
}
</style>
