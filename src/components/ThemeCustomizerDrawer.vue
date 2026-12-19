<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuDivider from '@vue-static-template/lulu/LuDivider.vue'
import LuDrawer from '@vue-static-template/lulu/LuDrawer.vue'
import LuSpace from '@vue-static-template/lulu/LuSpace.vue'
import { useLightTip } from '@vue-static-template/lulu/composables/useLightTip'
import { useTheme } from '@vue-static-template/lulu/composables/useTheme'
import { copyTextToClipboard } from '@/utils/doc-copy'

const {
  presetId,
  radius,
  componentHeight,
  fontSize,
  cssSnippet,
  presets,
  selectPreset,
  setRadius,
  setComponentHeight,
  setFontSize,
  resetTheme,
} = useTheme()

const tip = useLightTip()

function onRadiusInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  if (target) {
    setRadius(Number(target.value))
  }
}

function onHeightInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  if (target) {
    setComponentHeight(Number(target.value))
  }
}

function onFontInput(event: Event) {
  const target = event.target as HTMLInputElement | null
  if (target) {
    setFontSize(Number(target.value))
  }
}

async function copyCssVars() {
  await copyTextToClipboard(cssSnippet.value)
  tip.success('已复制主题 CSS 变量配置')
}

function handleReset() {
  resetTheme()
  tip.show('已恢复 LuLu Edge 默认主题')
}
</script>

<template>
  <LuDrawer
    title="外观与主题定制"
    description="实时调整 --ui-* CSS 变量，全站组件即刻响应并持久化至本地。"
    placement="right"
    width="360px"
    trigger-icon="palette"
    :trigger-icon-only="true"
    trigger-variant="ghost"
    trigger-aria-label="打开主题定制抽屉"
  >
    <div class="drawer-theme-stack">
      <section class="drawer-section">
        <div class="drawer-section-label">品牌主色预设（--ui-blue）</div>
        <div class="preset-grid">
          <button
            v-for="item in presets"
            type="button"
            class="preset-btn"
            :class="presetId === item.id ? 'preset-btn--active' : undefined"
            @click="selectPreset(item.id)"
          >
            <span class="preset-swatch" :style="`background-color: ${item.lightBlue}`"></span>
            <span class="preset-name">{{ item.name }}</span>
          </button>
        </div>
      </section>

      <section class="drawer-section">
        <div class="slider-row">
          <label for="drawer-radius" class="drawer-section-label">圆角半径（--ui-radius）</label>
          <span class="slider-val">{{ radius }}px</span>
        </div>
        <input id="drawer-radius" type="range" class="drawer-range" min="0" max="14" step="1" :value="radius" @input="onRadiusInput" />

        <div class="slider-row">
          <label for="drawer-height" class="drawer-section-label">控件高度（--ui-component-height）</label>
          <span class="slider-val">{{ componentHeight }}px</span>
        </div>
        <input id="drawer-height" type="range" class="drawer-range" min="32" max="48" step="2" :value="componentHeight" @input="onHeightInput" />

        <div class="slider-row">
          <label for="drawer-font" class="drawer-section-label">基准字号（--ui-font）</label>
          <span class="slider-val">{{ fontSize }}px</span>
        </div>
        <input id="drawer-font" type="range" class="drawer-range" min="12" max="16" step="1" :value="fontSize" @input="onFontInput" />
      </section>

      <LuDivider spacing="sm" />

      <section class="drawer-section">
        <div class="drawer-section-label">导出 CSS 覆盖变量</div>
        <pre class="drawer-css-preview"><code>{{ cssSnippet }}</code></pre>
        <LuSpace size="sm" :block="true" :wrap="false" class="drawer-actions">
          <span class="drawer-action-cell">
            <LuButton variant="primary" size="sm" icon="copy" :block="true" @click="copyCssVars">
              复制 CSS 变量
            </LuButton>
          </span>
          <span class="drawer-action-cell">
            <LuButton variant="default" size="sm" icon="refresh-cw" :block="true" @click="handleReset">
              恢复默认
            </LuButton>
          </span>
        </LuSpace>
      </section>
    </div>
  </LuDrawer>
</template>

<style scoped>
.drawer-theme-stack { display: flex; flex-direction: column; gap: 22px; }
.drawer-section { display: flex; flex-direction: column; gap: 10px; }
.drawer-section-label { font-size: 13px; font-weight: 600; color: var(--ui-heading, #1e2433); }

.preset-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }

.preset-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px);
  background-color: var(--ui-white, #ffffff);
  color: var(--ui-dark, #4c5161);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: border-color var(--ui-animate-time, 0.2s) ease;
  &:hover { border-color: var(--ui-blue, #2a80eb); }
}

.preset-btn--active {
  border-color: var(--ui-blue, #2a80eb);
  background-color: var(--ui-list-selected, #e0f0ff);
  color: var(--ui-heading, #1e2433);
  font-weight: 600;
}

.preset-swatch { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
.preset-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.slider-row { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; }
.slider-val { font-family: var(--ui-font-mono, monospace); font-size: 12.5px; font-variant-numeric: tabular-nums; color: var(--ui-blue, #2a80eb); }
.drawer-range { width: 100%; accent-color: var(--ui-blue, #2a80eb); cursor: pointer; }

.drawer-css-preview {
  margin: 0;
  padding: 12px 14px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: var(--ui-radius, 4px);
  background-color: var(--ui-light, #f7f9fa);
  font-size: 12px;
  line-height: 1.6;
  overflow-x: auto;
  color: var(--ui-dark, #4c5161);
}

.drawer-actions { display: flex; gap: 8px; }
.drawer-action-cell { flex: 1 1 0; min-width: 0; }
</style>
