<script setup lang="ts">
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'

const { slug } = defineProps<{ slug: string }>()
</script>

<template>
  <div v-if="slug === 'lu-container'" class="mc-box mc-center">
    <div class="mc-container-frame">
      <span class="mc-bar mc-bar--md"></span>
      <span class="mc-bar mc-bar--lg"></span>
    </div>
  </div>

  <div v-else-if="slug === 'lu-grid'" class="mc-grid-3">
    <span class="mc-cell"></span>
    <span class="mc-cell mc-cell--blue"></span>
    <span class="mc-cell"></span>
    <span class="mc-cell"></span>
    <span class="mc-cell"></span>
    <span class="mc-cell"></span>
  </div>

  <div v-else-if="slug === 'lu-menu'" class="mc-menu">
    <span class="mc-menu-item mc-menu-item--on">快速上手</span>
    <span class="mc-menu-item">内容与建站</span>
    <span class="mc-menu-item">定制主题</span>
  </div>

  <div v-else-if="slug === 'lu-toc'" class="mc-toc">
    <span class="mc-toc-line mc-toc-line--on">代码演示</span>
    <span class="mc-toc-line mc-toc-line--sub">基础用法</span>
    <span class="mc-toc-line">Props</span>
  </div>

  <div v-else-if="slug === 'lu-pager'" class="mc-pager">
    <div class="mc-pager-card"><span class="mc-muted">← 上一篇</span><span class="mc-bar mc-bar--md"></span></div>
    <div class="mc-pager-card mc-right"><span class="mc-muted">下一篇 →</span><span class="mc-bar mc-bar--md"></span></div>
  </div>

  <div v-else-if="slug === 'lu-back-top'" class="mc-box mc-center">
    <span class="mc-bt-btn"><LuIcon name="arrow-up" :size="15" /></span>
  </div>

  <div v-else-if="slug === 'lu-prose'" class="mc-prose">
    <span class="mc-prose-h"></span>
    <span class="mc-bar mc-bar--lg"></span>
    <div class="mc-callout"><span class="mc-bar mc-bar--md"></span></div>
  </div>

  <div v-else-if="slug === 'lu-image'" class="mc-img-frame">
    <span class="mc-img-sun"></span>
    <span class="mc-img-hill"></span>
    <span class="mc-zoom-badge"><LuIcon name="search" :size="10" /></span>
  </div>

  <div v-else-if="slug === 'lu-demo-block'" class="mc-demo">
    <div class="mc-demo-stage"><span class="mc-pill">示例</span></div>
    <div class="mc-demo-bar"><span class="mc-muted">复制</span><span class="mc-muted">源码</span></div>
  </div>

  <div v-else-if="slug === 'lu-steps'" class="mc-steps">
    <div class="mc-step"><span class="mc-dot mc-dot--done">1</span><span class="mc-bar mc-bar--sm"></span></div>
    <div class="mc-step"><span class="mc-dot mc-dot--on">2</span><span class="mc-bar mc-bar--sm"></span></div>
    <div class="mc-step"><span class="mc-dot">3</span><span class="mc-bar mc-bar--sm"></span></div>
  </div>

  <div v-else-if="slug === 'lu-compare'" class="mc-compare">
    <div class="mc-cmp-col mc-cmp-col--ok"><span class="mc-cmp-tag">推荐</span><span class="mc-bar mc-bar--lg"></span></div>
    <div class="mc-cmp-col mc-cmp-col--no"><span class="mc-cmp-tag mc-cmp-tag--no">避免</span><span class="mc-bar mc-bar--lg"></span></div>
  </div>

  <div v-else-if="slug === 'lu-timeline'" class="mc-tl">
    <div class="mc-tl-row"><span class="mc-tl-dot mc-tl-dot--on"></span><span class="mc-bar mc-bar--lg"></span></div>
    <div class="mc-tl-row"><span class="mc-tl-dot"></span><span class="mc-bar mc-bar--md"></span></div>
  </div>

  <div v-else-if="slug === 'lu-statistic'" class="mc-stat">
    <span class="mc-muted">静态产物体积</span>
    <span class="mc-stat-val">0 B</span>
    <span class="mc-stat-trend">↓ 100%</span>
  </div>

  <div v-else-if="slug === 'lu-carousel'" class="mc-carousel">
    <div class="mc-slide"><span class="mc-bar mc-bar--md"></span></div>
    <div class="mc-dots"><span class="mc-c-dot mc-c-dot--on"></span><span class="mc-c-dot"></span><span class="mc-c-dot"></span></div>
  </div>

  <div v-else-if="slug === 'lu-marquee'" class="mc-marquee">
    <span class="mc-chip">Vite 8</span>
    <span class="mc-chip mc-chip--blue">0 B JS</span>
    <span class="mc-chip">CSS 变量</span>
  </div>
</template>

<style scoped>
.mc-box { width: 100%; height: 100%; display: flex; }
.mc-center { align-items: center; justify-content: center; }
.mc-right { align-items: flex-end; }
.mc-bar { display: block; height: 5px; border-radius: 3px; background: var(--ui-border, #d0d0d5); }
.mc-bar--lg { width: 100%; }
.mc-bar--md { width: 62%; background: var(--ui-heading, #1e2433); opacity: 0.25; }
.mc-bar--sm { width: 70%; }
.mc-muted { font-size: 9.5px; color: var(--ui-gray, #767f90); }
.mc-container-frame {
  width: 78%; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px;
  border: 1px dashed var(--ui-blue, #2a80eb); border-radius: 4px; background: var(--ui-white, #fff);
}
.mc-grid-3 { width: 88%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.mc-cell { height: 22px; border-radius: 3px; background: var(--ui-border, #d0d0d5); opacity: 0.55; }
.mc-cell--blue { background: var(--ui-blue, #2a80eb); opacity: 0.7; }
.mc-menu { width: 84%; display: flex; flex-direction: column; gap: 3px; border-left: 1px solid var(--ui-light-border, #ededef); }
.mc-menu-item { padding: 3px 10px; font-size: 10.5px; color: var(--ui-gray, #767f90); border-left: 2px solid transparent; margin-left: -1px; }
.mc-menu-item--on { color: var(--ui-blue, #2a80eb); font-weight: 600; border-left-color: var(--ui-blue, #2a80eb); background: var(--ui-list-selected, #e0f0ff); border-radius: 0 3px 3px 0; }
.mc-toc { width: 72%; display: flex; flex-direction: column; gap: 4px; border-left: 1px solid var(--ui-light-border, #ededef); }
.mc-toc-line { padding-left: 10px; font-size: 10px; color: var(--ui-gray, #767f90); border-left: 2px solid transparent; margin-left: -1px; }
.mc-toc-line--sub { padding-left: 18px; }
.mc-toc-line--on { color: var(--ui-blue, #2a80eb); border-left-color: var(--ui-blue, #2a80eb); font-weight: 600; }
.mc-pager { width: 92%; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.mc-pager-card { padding: 8px; border: 1px solid var(--ui-border, #d0d0d5); border-radius: 4px; background: var(--ui-white, #fff); display: flex; flex-direction: column; gap: 5px; }
.mc-bt-btn {
  width: 34px; height: 34px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--ui-border, #d0d0d5); background: var(--ui-white, #fff); color: var(--ui-heading, #1e2433); box-shadow: var(--ui-shadow-sm);
}
.mc-prose { width: 88%; display: flex; flex-direction: column; gap: 6px; }
.mc-prose-h { width: 42%; height: 8px; border-radius: 3px; background: var(--ui-heading, #1e2433); opacity: 0.45; }
.mc-callout { padding: 6px 8px; border-left: 3px solid var(--ui-blue, #2a80eb); background: color-mix(in srgb, var(--ui-blue, #2a80eb) 10%, transparent); border-radius: 0 3px 3px 0; }
.mc-img-frame {
  position: relative; width: 108px; height: 68px; border-radius: 6px; border: 1px solid var(--ui-border, #d0d0d5);
  background: var(--ui-white, #fff); overflow: hidden;
}
.mc-img-sun {
  position: absolute; top: 12px; left: 18px; width: 14px; height: 14px; border-radius: 999px;
  background: color-mix(in srgb, var(--ui-blue, #2a80eb) 35%, transparent);
}
.mc-img-hill {
  position: absolute; left: -8px; right: -8px; bottom: -18px; height: 42px;
  border-radius: 50% 50% 0 0; background: color-mix(in srgb, var(--ui-blue, #2a80eb) 18%, var(--ui-light, #f7f9fa));
}
.mc-zoom-badge {
  position: absolute; right: 5px; bottom: 5px; width: 18px; height: 18px; border-radius: 999px;
  background: var(--ui-blue, #2a80eb); color: #fff; display: flex; align-items: center; justify-content: center;
}
.mc-demo { width: 88%; border: 1px solid var(--ui-border, #d0d0d5); border-radius: 4px; background: var(--ui-white, #fff); overflow: hidden; }
.mc-demo-stage { padding: 14px; display: flex; justify-content: center; }
.mc-pill { padding: 2px 10px; font-size: 10px; border-radius: 4px; background: var(--ui-blue, #2a80eb); color: #fff; }
.mc-demo-bar { display: flex; justify-content: flex-end; gap: 8px; padding: 4px 8px; border-top: 1px solid var(--ui-light-border, #ededef); background: var(--ui-light, #f7f9fa); }
.mc-steps { width: 82%; display: flex; flex-direction: column; gap: 6px; }
.mc-step { display: flex; align-items: center; gap: 8px; }
.mc-dot { width: 16px; height: 16px; border-radius: 999px; font-size: 9px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--ui-border, #d0d0d5); color: var(--ui-gray, #767f90); flex-shrink: 0; }
.mc-dot--done { background: var(--ui-green, #1cad70); border-color: var(--ui-green, #1cad70); color: #fff; }
.mc-dot--on { background: var(--ui-blue, #2a80eb); border-color: var(--ui-blue, #2a80eb); color: #fff; }
.mc-compare { width: 92%; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.mc-cmp-col { padding: 8px; border-radius: 4px; background: var(--ui-white, #fff); border: 1px solid var(--ui-border, #d0d0d5); display: flex; flex-direction: column; gap: 6px; }
.mc-cmp-col--ok { border-top: 2px solid var(--ui-green, #1cad70); }
.mc-cmp-col--no { border-top: 2px solid var(--ui-red, #eb4646); }
.mc-cmp-tag { font-size: 9.5px; font-weight: 600; color: var(--ui-green, #1cad70); }
.mc-cmp-tag--no { color: var(--ui-red, #eb4646); }
.mc-tl { width: 82%; display: flex; flex-direction: column; gap: 10px; border-left: 1px solid var(--ui-border, #d0d0d5); padding-left: 10px; }
.mc-tl-row { position: relative; display: flex; align-items: center; }
.mc-tl-dot { position: absolute; left: -14px; width: 7px; height: 7px; border-radius: 999px; background: var(--ui-border, #d0d0d5); }
.mc-tl-dot--on { background: var(--ui-blue, #2a80eb); }
.mc-stat { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.mc-stat-val { font-family: var(--ui-font-mono); font-size: 20px; font-weight: 700; color: var(--ui-heading, #1e2433); line-height: 1.1; }
.mc-stat-trend { font-size: 10px; font-weight: 600; color: var(--ui-green, #1cad70); }
.mc-carousel { width: 88%; display: flex; flex-direction: column; gap: 8px; align-items: center; }
.mc-slide { width: 100%; height: 46px; border-radius: 4px; border: 1px solid var(--ui-border, #d0d0d5); background: var(--ui-white, #fff); display: flex; align-items: center; justify-content: center; }
.mc-dots { display: flex; gap: 4px; }
.mc-c-dot { width: 5px; height: 5px; border-radius: 999px; background: var(--ui-border, #d0d0d5); }
.mc-c-dot--on { width: 12px; background: var(--ui-blue, #2a80eb); }
.mc-marquee { display: flex; gap: 6px; overflow: hidden; }
.mc-chip { padding: 3px 9px; font-size: 10px; font-weight: 500; border-radius: 999px; border: 1px solid var(--ui-border, #d0d0d5); background: var(--ui-white, #fff); color: var(--ui-dark, #4c5161); white-space: nowrap; }
.mc-chip--blue { border-color: color-mix(in srgb, var(--ui-blue, #2a80eb) 35%, transparent); color: var(--ui-blue, #2a80eb); background: var(--ui-list-selected, #e0f0ff); }
</style>
