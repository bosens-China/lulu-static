<script setup lang="ts">
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'

const { slug } = defineProps<{ slug: string }>()
</script>

<template>
  <div v-if="slug === 'lu-button'" class="m-row">
    <span class="m-btn m-btn--primary">主要</span>
    <span class="m-btn">默认</span>
    <span class="m-btn m-btn--danger">删除</span>
  </div>

  <div v-else-if="slug === 'lu-icon'" class="m-icons">
    <LuIcon name="sun" :size="16" />
    <LuIcon name="palette" :size="16" />
    <LuIcon name="search" :size="16" />
    <LuIcon name="code" :size="16" />
    <LuIcon name="zap" :size="16" />
  </div>

  <div v-else-if="slug === 'lu-tag'" class="m-row">
    <span class="m-tag m-tag--blue">Primary</span>
    <span class="m-tag m-tag--green">0 B JS</span>
    <span class="m-tag m-tag--orange">Edge</span>
  </div>

  <div v-else-if="slug === 'lu-kbd'" class="m-row">
    <kbd class="m-kbd">⌘</kbd>
    <kbd class="m-kbd">K</kbd>
    <kbd class="m-kbd">Esc</kbd>
  </div>

  <div v-else-if="slug === 'lu-avatar'" class="m-row">
    <span class="m-av m-av--blue">清岚</span>
    <span class="m-av m-av--green">AC</span>
    <span class="m-av m-av--sq"><LuIcon name="user" :size="13" /></span>
  </div>

  <div v-else-if="slug === 'lu-badge'" class="m-row">
    <span class="m-bdg-wrap"><span class="m-btn">通知</span><span class="m-bdg">99+</span></span>
    <span class="m-bdg-wrap"><span class="m-btn">消息</span><span class="m-bdg m-bdg--dot"></span></span>
  </div>

  <div v-else-if="slug === 'lu-card'" class="m-card">
    <div class="m-card-head">
      <span class="m-bar m-bar--md"></span>
      <span class="m-dot"></span>
    </div>
    <span class="m-bar m-bar--lg"></span>
    <span class="m-bar m-bar--sm"></span>
  </div>

  <div v-else-if="slug === 'lu-divider'" class="m-col m-full">
    <span class="m-bar m-bar--lg"></span>
    <div class="m-div-row"><span class="m-div-line"></span><span class="m-txt">分组</span><span class="m-div-line"></span></div>
    <span class="m-bar m-bar--md"></span>
  </div>

  <div v-else-if="slug === 'lu-config-provider'" class="m-cfg-pair">
    <div class="m-cfg-half m-cfg-half--light">
      <span class="m-cfg-dot m-cfg-dot--green"></span>
      <span class="m-bar m-bar--md"></span>
    </div>
    <div class="m-cfg-half m-cfg-half--dark">
      <span class="m-cfg-dot m-cfg-dot--blue"></span>
      <span class="m-bar m-bar--md"></span>
    </div>
  </div>

  <div v-else-if="slug === 'lu-scrollbar'" class="m-sb-box">
    <div class="m-sb-lines">
      <span class="m-bar m-bar--lg"></span>
      <span class="m-bar m-bar--md"></span>
      <span class="m-bar m-bar--lg"></span>
      <span class="m-bar m-bar--sm"></span>
    </div>
    <div class="m-sb-rail"><span class="m-sb-thumb"></span></div>
  </div>

  <div v-else-if="slug === 'lu-layout'" class="m-ly-box">
    <div class="m-ly-top"></div>
    <div class="m-ly-mid">
      <div class="m-ly-side"></div>
      <div class="m-ly-main"><span class="m-bar m-bar--md"></span><span class="m-bar m-bar--lg"></span></div>
    </div>
  </div>

  <div v-else-if="slug === 'lu-space'" class="m-sp-row">
    <span class="m-sp-block"></span>
    <span class="m-sp-gap"></span>
    <span class="m-sp-block m-sp-block--blue"></span>
    <span class="m-sp-gap"></span>
    <span class="m-sp-block"></span>
  </div>

  <div v-else-if="slug === 'lu-input'" class="m-input">
    <LuIcon name="search" :size="13" />
    <span>输入关键词...</span>
  </div>

  <div v-else-if="slug === 'lu-textarea'" class="m-textarea">
    <span class="m-bar m-bar--lg"></span>
    <span class="m-bar m-bar--md"></span>
  </div>

  <div v-else-if="slug === 'lu-checkbox'" class="m-col">
    <div class="m-check-row"><span class="m-box m-box--on">✓</span><span class="m-txt">暗色主题</span></div>
    <div class="m-check-row"><span class="m-box m-box--mid">−</span><span class="m-txt">部分全选</span></div>
  </div>

  <div v-else-if="slug === 'lu-radio'" class="m-col">
    <div class="m-check-row"><span class="m-radio m-radio--on"></span><span class="m-txt">external</span></div>
    <div class="m-check-row"><span class="m-radio"></span><span class="m-txt">all</span></div>
  </div>

  <div v-else-if="slug === 'lu-switch'" class="m-row">
    <span class="m-switch m-switch--on"><span class="m-thumb"></span></span>
    <span class="m-switch"><span class="m-thumb"></span></span>
  </div>

  <div v-else-if="slug === 'lu-select'" class="m-input m-between">
    <span>生产环境</span>
    <LuIcon name="chevron-down" :size="13" />
  </div>

  <div v-else-if="slug === 'lu-range'" class="m-range-wrap">
    <div class="m-track"><span class="m-fill" style="width: 64%"></span></div>
    <span class="m-knob" style="left: 64%"></span>
  </div>

  <div v-else-if="slug === 'lu-form'" class="m-col m-full">
    <div class="m-input m-input--err"><span>invalid@</span></div>
    <span class="m-err-txt">邮箱格式不正确</span>
  </div>

  <div v-else-if="slug === 'lu-form-item'" class="m-col m-full">
    <span class="m-txt"><strong>*</strong> 应用名称</span>
    <div class="m-input"><span>lulu-docs</span></div>
  </div>

  <div v-else-if="slug === 'lu-segmented'" class="m-seg">
    <span class="m-seg-item">日</span>
    <span class="m-seg-item m-seg-item--on">周</span>
    <span class="m-seg-item">月</span>
  </div>
</template>

<style scoped>
.m-row { display: inline-flex; align-items: center; gap: 6px; }
.m-col { display: flex; flex-direction: column; gap: 6px; }
.m-full { width: 100%; max-width: 170px; }
.m-txt { font-size: 11.5px; color: var(--ui-dark, #4c5161); }
.m-btn {
  padding: 4px 10px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  font-size: 11px;
  font-weight: 500;
}
.m-btn--primary { border-color: var(--ui-blue, #2a80eb); background: var(--ui-blue, #2a80eb); color: #ffffff; }
.m-btn--danger { border-color: var(--ui-red, #eb4646); background: var(--ui-red, #eb4646); color: #ffffff; }
.m-icons { display: inline-flex; gap: 10px; color: var(--ui-heading, #1e2433); }
.m-tag { padding: 2px 7px; border-radius: var(--ui-radius, 4px); font-size: 10.5px; font-weight: 600; }
.m-tag--blue { background: color-mix(in srgb, var(--ui-blue, #2a80eb) 14%, transparent); color: var(--ui-blue, #2a80eb); }
.m-tag--green { background: color-mix(in srgb, var(--ui-green, #1cad70) 14%, transparent); color: color-mix(in srgb, var(--ui-green, #1cad70) 62%, var(--ui-heading, #1e2433)); }
.m-tag--orange { background: color-mix(in srgb, var(--ui-orange, #f59b00) 16%, transparent); color: color-mix(in srgb, var(--ui-orange, #f59b00) 55%, var(--ui-heading, #1e2433)); }
.m-kbd {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 22px; height: 22px; padding: 0 6px;
  border: 1px solid var(--ui-border, #d0d0d5); border-bottom-width: 2px;
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  font-family: var(--ui-font-mono); font-size: 11px; color: var(--ui-heading, #1e2433);
}
.m-track { height: 7px; border-radius: 99px; background: var(--ui-light-border, #ededef); overflow: hidden; }
.m-fill { display: block; height: 100%; border-radius: 99px; background: var(--ui-blue, #2a80eb); }
.m-card {
  width: 158px; padding: 10px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  display: flex; flex-direction: column; gap: 6px;
}
.m-card-head { display: flex; justify-content: space-between; align-items: center; }
.m-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ui-blue, #2a80eb); }
.m-bar { display: block; height: 6px; border-radius: 3px; background: var(--ui-border, #d0d0d5); }
.m-bar--lg { width: 100%; }
.m-bar--md { width: 64%; background: var(--ui-heading, #1e2433); opacity: 0.28; }
.m-bar--sm { width: 46%; opacity: 0.65; }
.m-input {
  width: 162px; height: 28px; padding: 0 8px; display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff); font-size: 11px; color: var(--ui-gray, #767f90);
}
.m-between { justify-content: space-between; color: var(--ui-heading, #1e2433); }
.m-input--err { border-color: var(--ui-red, #eb4646); color: var(--ui-heading, #1e2433); }
.m-err-txt { font-size: 10.5px; color: var(--ui-red, #eb4646); }
.m-textarea {
  width: 162px; height: 46px; padding: 8px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  display: flex; flex-direction: column; gap: 6px;
}
.m-check-row { display: inline-flex; align-items: center; gap: 6px; }
.m-box {
  width: 15px; height: 15px; border-radius: 3px; display: inline-flex; align-items: center; justify-content: center;
  font-size: 10px; font-weight: 700; color: #ffffff; background: var(--ui-blue, #2a80eb);
}
.m-box--mid { background: var(--ui-blue, #2a80eb); }
.m-radio {
  width: 15px; height: 15px; border-radius: 50%; border: 1.5px solid var(--ui-border, #d0d0d5);
  background: var(--ui-white, #ffffff); display: inline-block; position: relative;
}
.m-radio--on { border-color: var(--ui-blue, #2a80eb); box-shadow: inset 0 0 0 3.5px var(--ui-white, #ffffff); background: var(--ui-blue, #2a80eb); }
.m-switch {
  width: 34px; height: 19px; padding: 2px; border-radius: 99px; background: var(--ui-border, #d0d0d5);
  display: inline-flex; align-items: center;
}
.m-switch--on { background: var(--ui-blue, #2a80eb); justify-content: flex-end; }
.m-thumb { width: 15px; height: 15px; border-radius: 50%; background: #ffffff; }
.m-range-wrap { position: relative; width: 162px; padding: 6px 0; }
.m-knob {
  position: absolute; top: 50%; transform: translate(-50%, -50%);
  width: 14px; height: 14px; border-radius: 50%; background: var(--ui-white, #ffffff);
  border: 2px solid var(--ui-blue, #2a80eb);
}
.m-cfg-pair {
  width: 162px; height: 52px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
}
.m-cfg-half {
  padding: 8px; border-radius: var(--ui-radius, 4px); border: 1px solid var(--ui-border, #d0d0d5);
  display: flex; flex-direction: column; justify-content: space-between;
}
.m-cfg-half--light { background: #ffffff; }
.m-cfg-half--dark { background: #09090b; border-color: #27272a; }
.m-cfg-dot { width: 10px; height: 10px; border-radius: 50%; }
.m-cfg-dot--green { background: #109966; }
.m-cfg-dot--blue { background: #3b82f6; }
.m-sb-box {
  width: 162px; height: 56px; padding: 8px 6px 8px 10px;
  border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff); display: flex; gap: 8px; align-items: stretch;
}
.m-sb-lines { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.m-sb-rail {
  width: 5px; border-radius: 99px; background: var(--ui-light-border, #ededef);
  padding: 2px 0; display: flex; align-items: flex-start;
}
.m-sb-thumb { width: 100%; height: 22px; border-radius: 99px; background: var(--ui-gray, #767f90); }
.m-ly-box {
  width: 162px; height: 58px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  overflow: hidden; display: flex; flex-direction: column;
}
.m-ly-top { height: 14px; background: var(--ui-light, #f7f9fa); border-bottom: 1px solid var(--ui-border, #d0d0d5); }
.m-ly-mid { flex: 1; display: flex; }
.m-ly-side { width: 42px; background: var(--ui-light, #f7f9fa); border-right: 1px solid var(--ui-border, #d0d0d5); }
.m-ly-main { flex: 1; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
.m-sp-row { display: inline-flex; align-items: center; }
.m-sp-block {
  width: 34px; height: 24px; border-radius: var(--ui-radius, 4px);
  border: 1px solid var(--ui-border, #d0d0d5); background: var(--ui-white, #ffffff);
}
.m-sp-block--blue { border-color: var(--ui-blue, #2a80eb); background: var(--ui-blue, #2a80eb); }
.m-sp-gap { width: 12px; height: 14px; border-left: 1px dashed var(--ui-blue, #2a80eb); border-right: 1px dashed var(--ui-blue, #2a80eb); opacity: 0.55; }
.m-av {
  width: 30px; height: 30px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 600; border: 1px solid var(--ui-border, #d0d0d5); background: var(--ui-white, #ffffff); color: var(--ui-heading, #1e2433);
}
.m-av--blue { background: color-mix(in srgb, var(--ui-blue, #2a80eb) 14%, var(--ui-white, #ffffff)); color: var(--ui-blue, #2a80eb); border-color: color-mix(in srgb, var(--ui-blue, #2a80eb) 30%, transparent); }
.m-av--green { background: color-mix(in srgb, var(--ui-green, #1cad70) 14%, var(--ui-white, #ffffff)); color: var(--ui-green, #1cad70); border-color: color-mix(in srgb, var(--ui-green, #1cad70) 30%, transparent); }
.m-av--sq { border-radius: 6px; }
.m-bdg-wrap { position: relative; display: inline-flex; }
.m-bdg {
  position: absolute; top: -6px; right: -8px; padding: 0 5px; height: 15px; border-radius: 99px;
  background: var(--ui-red, #eb4646); color: #ffffff; font-family: var(--ui-font-mono); font-size: 9.5px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
}
.m-bdg--dot { width: 8px; height: 8px; padding: 0; top: -3px; right: -3px; }
.m-div-row { display: flex; align-items: center; gap: 6px; }
.m-div-line { flex: 1; height: 0; border-top: 1px dashed var(--ui-border, #d0d0d5); }
.m-seg {
  display: inline-flex; gap: 2px; padding: 3px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: calc(var(--ui-radius, 4px) + 2px); background: var(--ui-white, #ffffff);
}
.m-seg-item { padding: 3px 12px; border-radius: var(--ui-radius, 4px); font-size: 11px; color: var(--ui-gray, #767f90); }
.m-seg-item--on { background: var(--ui-blue, #2a80eb); color: #ffffff; font-weight: 600; }
</style>
