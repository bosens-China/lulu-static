<script setup lang="ts">
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'

const { slug } = defineProps<{ slug: string }>()
</script>

<template>
  <div v-if="slug === 'lu-breadcrumb'" class="m-crumb">
    <span>概览</span><span class="m-sep">/</span><span>组件</span><span class="m-sep">/</span><strong>当前页</strong>
  </div>

  <div v-else-if="slug === 'lu-tab'" class="m-tab-box">
    <div class="m-tabs">
      <span class="m-tab m-tab--on">概览</span>
      <span class="m-tab">体积</span>
      <span class="m-tab">主题</span>
    </div>
    <span class="m-bar m-bar--lg"></span>
  </div>

  <div v-else-if="slug === 'lu-drawer'" class="m-stage">
    <div class="m-drawer-pane">
      <span class="m-bar m-bar--md"></span>
      <span class="m-bar m-bar--lg"></span>
    </div>
  </div>

  <div v-else-if="slug === 'lu-dialog'" class="m-stage m-center">
    <div class="m-modal">
      <span class="m-bar m-bar--md"></span>
      <span class="m-bar m-bar--lg"></span>
      <div class="m-modal-foot"><span class="m-chip">取消</span><span class="m-chip m-chip--blue">确定</span></div>
    </div>
  </div>

  <div v-else-if="slug === 'lu-drop'" class="m-drop">
    <span class="m-drop-item m-drop-item--on">复制导入</span>
    <span class="m-drop-item">导出令牌</span>
  </div>

  <div v-else-if="slug === 'lu-popover'" class="m-col-center">
    <div class="m-pop-card">
      <span class="m-bar m-bar--md"></span>
      <div class="m-modal-foot"><span class="m-chip">取消</span><span class="m-chip m-chip--blue">确认</span></div>
    </div>
    <span class="m-chip">原生 Popover</span>
  </div>

  <div v-else-if="slug === 'lu-command'" class="m-cmd">
    <div class="m-cmd-top">
      <LuIcon name="search" :size="12" />
      <span>搜索组件...</span>
      <kbd class="m-kbd">⌘K</kbd>
    </div>
    <div class="m-cmd-row m-cmd-row--on">LuButton · 按钮</div>
    <div class="m-cmd-row">LuDrawer · 抽屉</div>
  </div>

  <div v-else-if="slug === 'lu-alert'" class="m-alert">
    <LuIcon name="info" :size="14" />
    <span>按需导入 · 0 B 无关代码</span>
  </div>

  <div v-else-if="slug === 'lu-tips'" class="m-col-center">
    <span class="m-bubble">纯 CSS 悬停提示</span>
    <span class="m-chip">悬停触发</span>
  </div>

  <div v-else-if="slug === 'lu-light-tip'" class="m-toast">
    <LuIcon name="check-circle" :size="13" />
    <span>已复制到剪贴板</span>
  </div>

  <div v-else-if="slug === 'lu-empty'" class="m-col-center">
    <span class="m-empty-icon"><LuIcon name="package" :size="16" /></span>
    <span class="m-muted">暂无匹配数据</span>
  </div>

  <div v-else-if="slug === 'lu-table'" class="m-table">
    <div class="m-tr m-tr--head"><span>组件</span><span>JS</span></div>
    <div class="m-tr"><span>LuButton</span><span>0 B</span></div>
    <div class="m-tr"><span>LuTable</span><span>分页</span></div>
  </div>

  <div v-else-if="slug === 'lu-pagination'" class="m-pages">
    <span class="m-pg">‹</span>
    <span class="m-pg m-pg--on">1</span>
    <span class="m-pg">2</span>
    <span class="m-pg">3</span>
    <span class="m-pg">›</span>
  </div>

  <div v-else-if="slug === 'lu-loading'" class="m-row">
    <span class="m-spin"></span>
    <span class="m-muted">正在编译...</span>
  </div>

  <div v-else-if="slug === 'lu-progress'" class="m-col-full">
    <div class="m-track"><span class="m-fill" style="width: 78%"></span></div>
    <div class="m-track"><span class="m-fill m-fill--green" style="width: 100%"></span></div>
  </div>

  <div v-else-if="slug === 'lu-collapse'" class="m-col-full">
    <div class="m-acc">
      <span>手风琴展开</span>
      <LuIcon name="chevron-down" :size="13" />
    </div>
    <div class="m-acc-body"><span class="m-bar m-bar--lg"></span></div>
  </div>

  <div v-else-if="slug === 'lu-code-block'" class="m-code">
    <div class="m-code-line"><span class="m-kw">&lt;LuButton</span> <span class="m-attr">variant</span>=<span class="m-str">"primary"</span>&gt;</div>
    <div class="m-code-line">  0 B JS 按钮</div>
  </div>
</template>

<style scoped>
.m-bar { display: block; height: 6px; border-radius: 3px; background: var(--ui-border, #d0d0d5); }
.m-bar--lg { width: 100%; }
.m-bar--md { width: 58%; background: var(--ui-heading, #1e2433); opacity: 0.28; }
.m-tab-box { width: 162px; display: flex; flex-direction: column; gap: 10px; }
.m-tabs { display: flex; gap: 12px; border-bottom: 1px solid var(--ui-border, #d0d0d5); font-size: 11px; color: var(--ui-gray, #767f90); }
.m-tab { padding-bottom: 4px; }
.m-tab--on { color: var(--ui-blue, #2a80eb); border-bottom: 2px solid var(--ui-blue, #2a80eb); font-weight: 600; margin-bottom: -1px; }
.m-stage {
  width: 162px; height: 62px; border-radius: var(--ui-radius, 4px);
  background: color-mix(in srgb, var(--ui-dark, #4c5161) 14%, transparent);
  display: flex; justify-content: flex-end; overflow: hidden;
}
.m-center { align-items: center; justify-content: center; }
.m-drawer-pane {
  width: 72px; height: 100%; padding: 10px 8px; background: var(--ui-white, #ffffff);
  border-left: 1px solid var(--ui-border, #d0d0d5); display: flex; flex-direction: column; gap: 7px;
}
.m-modal {
  width: 124px; padding: 8px; border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  border: 1px solid var(--ui-border, #d0d0d5); display: flex; flex-direction: column; gap: 6px;
}
.m-modal-foot { display: flex; justify-content: flex-end; gap: 4px; }
.m-chip {
  padding: 2px 7px; border-radius: 3px; border: 1px solid var(--ui-border, #d0d0d5);
  background: var(--ui-white, #ffffff); font-size: 10px; color: var(--ui-dark, #4c5161);
}
.m-chip--blue { border-color: var(--ui-blue, #2a80eb); background: var(--ui-blue, #2a80eb); color: #ffffff; }
.m-drop {
  width: 136px; padding: 4px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  display: flex; flex-direction: column; gap: 2px; font-size: 11px;
}
.m-drop-item { padding: 4px 8px; border-radius: 3px; color: var(--ui-dark, #4c5161); }
.m-drop-item--on { background: var(--ui-list-selected, #e0f0ff); color: var(--ui-blue, #2a80eb); font-weight: 600; }
.m-cmd {
  width: 170px; border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff); overflow: hidden; font-size: 10.5px;
}
.m-cmd-top {
  display: flex; align-items: center; gap: 5px; padding: 5px 7px;
  border-bottom: 1px solid var(--ui-light-border, #ededef); color: var(--ui-gray, #767f90);
}
.m-kbd {
  margin-left: auto; padding: 0 4px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: 3px; font-family: var(--ui-font-mono); font-size: 9.5px;
}
.m-cmd-row { padding: 4px 7px; color: var(--ui-dark, #4c5161); }
.m-cmd-row--on { background: var(--ui-list-selected, #e0f0ff); color: var(--ui-blue, #2a80eb); font-weight: 600; }
.m-alert {
  display: inline-flex; align-items: center; gap: 6px; padding: 7px 10px;
  border: 1px solid color-mix(in srgb, var(--ui-blue, #2a80eb) 32%, transparent);
  border-radius: var(--ui-radius, 4px);
  background: color-mix(in srgb, var(--ui-blue, #2a80eb) 10%, var(--ui-white, #ffffff));
  color: var(--ui-blue, #2a80eb); font-size: 11px; font-weight: 500;
}
.m-col-center { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.m-bubble { padding: 4px 9px; border-radius: var(--ui-radius, 4px); background: var(--ui-tip-bg, #2f3542); color: var(--ui-tip-text, #ffffff); font-size: 10.5px; }
.m-toast {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px;
  border-radius: var(--ui-radius, 4px); background: var(--ui-green, #1cad70); color: #ffffff; font-size: 11px; font-weight: 500;
}
.m-empty-icon {
  width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--ui-border, #d0d0d5);
  background: var(--ui-white, #ffffff); color: var(--ui-gray, #767f90);
  display: inline-flex; align-items: center; justify-content: center;
}
.m-muted { font-size: 11px; color: var(--ui-gray, #767f90); }
.m-table {
  width: 162px; border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff); overflow: hidden; font-size: 10.5px;
}
.m-tr { display: flex; justify-content: space-between; padding: 4px 8px; border-top: 1px solid var(--ui-light-border, #ededef); color: var(--ui-dark, #4c5161); }
.m-tr--head { border-top: 0; background: var(--ui-light, #f7f9fa); color: var(--ui-heading, #1e2433); font-weight: 600; }
.m-pages { display: inline-flex; gap: 4px; }
.m-pg {
  width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff); font-size: 11px; color: var(--ui-dark, #4c5161);
}
.m-pg--on { border-color: var(--ui-blue, #2a80eb); background: var(--ui-blue, #2a80eb); color: #ffffff; }
.m-code {
  width: 172px; padding: 8px 10px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-code-bg, var(--ui-light, #f7f9fa));
  font-family: var(--ui-font-mono); font-size: 10px; line-height: 1.5; color: var(--ui-dark, #4c5161);
}
.m-kw { color: var(--ui-green, #1cad70); }
.m-attr { color: var(--ui-blue, #2a80eb); }
.m-str { color: var(--ui-orange, #f59b00); }
.m-row { display: inline-flex; align-items: center; gap: 6px; }
.m-col-full { width: 100%; max-width: 162px; display: flex; flex-direction: column; gap: 6px; }
.m-crumb { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--ui-gray, #767f90); }
.m-crumb strong { color: var(--ui-heading, #1e2433); font-weight: 600; }
.m-sep { opacity: 0.5; }
.m-pop-card {
  width: 130px; padding: 7px; border: 1px solid var(--ui-border, #d0d0d5); border-radius: var(--ui-radius, 4px);
  background: var(--ui-white, #ffffff); display: flex; flex-direction: column; gap: 6px; box-shadow: var(--ui-shadow-sm);
}
.m-spin {
  width: 18px; height: 18px; border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--ui-blue, #2a80eb) 22%, transparent);
  border-top-color: var(--ui-blue, #2a80eb);
}
.m-track { height: 7px; border-radius: 99px; background: var(--ui-light-border, #ededef); overflow: hidden; }
.m-fill { display: block; height: 100%; border-radius: 99px; background: var(--ui-blue, #2a80eb); }
.m-fill--green { background: var(--ui-green, #1cad70); }
.m-acc {
  display: flex; align-items: center; justify-content: space-between;
  padding: 5px 8px; border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px); background: var(--ui-white, #ffffff);
  font-size: 11px; color: var(--ui-heading, #1e2433);
}
.m-acc-body { padding: 6px 8px; border: 1px solid var(--ui-light-border, #ededef); border-radius: var(--ui-radius, 4px); }
</style>
