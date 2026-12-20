<script setup lang="ts">
import { definePageMeta } from 'vite-plugin-vue-static'
import BrandLogo from '@/components/BrandLogo.vue'
import LuAlert from '@vue-static-template/lulu/LuAlert.vue'
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuCodeBlock from '@vue-static-template/lulu/LuCodeBlock.vue'
import LuDivider from '@vue-static-template/lulu/LuDivider.vue'
import LuInput from '@vue-static-template/lulu/LuInput.vue'
import LuSpace from '@vue-static-template/lulu/LuSpace.vue'
import LuSwitch from '@vue-static-template/lulu/LuSwitch.vue'
import LuTab from '@vue-static-template/lulu/LuTab.vue'
import LuTag from '@vue-static-template/lulu/LuTag.vue'
import { COMPONENTS_CATALOG, QUICK_START_SNIPPET, VITE_CONFIG_SNIPPET } from '@/data/components-catalog'
import { QUICK_START_HTML, VITE_CONFIG_HTML } from '@/data/highlighted-catalog'

definePageMeta({
  title: 'LuLu Static — vite-plugin-vue-static 官方零 VDOM 组件库',
  description: 'LuLu Static（@vue-static-template/lulu）：面向 vite-plugin-vue-static 打造的零 VDOM 组件库，提供 39 个按需编译的现代 Vue 3.5 SFC 组件。',
  lang: 'zh-CN',
})

const viteConfigHtml = VITE_CONFIG_HTML
const quickStartHtml = QUICK_START_HTML

const previewTabs = [
  { key: 'controls', label: '表单控件' },
  { key: 'feedback', label: '状态反馈' },
]
</script>

<template>
  <section class="hero-band">
    <div class="page-container hero-grid">
      <div class="hero-copy">
        <div class="hero-brand-row">
          <BrandLogo :size="36" />
          <span class="hero-meta">vite-plugin-vue-static 0.11.0 · Vue 3.5 SFC</span>
        </div>

        <h1 class="hero-title">
          编译为原生 DOM 的 <span class="hero-accent">零 VDOM</span> 组件库
        </h1>

        <p class="hero-lead">
          基于 LuLu Edge 视觉语义构建的 {{ COMPONENTS_CATALOG.length }} 个按需组件：纯展示组件在构建期擦除为 0 B JS，交互组件编译为轻量原生 DOM 绑定，原生 CSS 变量驱动亮暗双色主题。
        </p>

        <LuSpace size="md" class="hero-actions">
          <LuButton variant="primary" size="lg" href="./guide/index.html" icon="book-open">
            快速上手
          </LuButton>
          <LuButton variant="default" size="lg" href="./components/index.html" icon="layout-grid">
            浏览全部 {{ COMPONENTS_CATALOG.length }} 个组件
          </LuButton>
        </LuSpace>
      </div>

      <div class="hero-stage">
        <div class="hero-card">
          <div class="hero-card-top">
            <span class="hero-card-title">实时组件组合</span>
            <span class="hero-meta">可交互预览</span>
          </div>
          <LuTab :items="previewTabs" default-active="controls" variant="pill">
            <template #panel1>
              <LuSpace direction="vertical" size="md" class="stage-stack">
                <LuInput
                  name="heroProject"
                  size="sm"
                  prefix-icon="terminal"
                  placeholder="my-static-site"
                  aria-label="项目名称示例"
                />
                <LuSwitch label="跟随系统自动切换深浅色" :checked="true" :show-status="true" />
                <LuDivider spacing="sm" />
                <LuSpace size="sm" align="center">
                  <LuButton variant="primary" size="sm" icon="zap">构建产物</LuButton>
                  <LuButton size="sm" href="./components/lu-button.html">组件文档</LuButton>
                </LuSpace>
              </LuSpace>
            </template>
            <template #panel2>
              <LuSpace direction="vertical" size="md" class="stage-stack">
                <LuAlert
                  variant="info"
                  title="按需子路径导入"
                  description="仅引用的组件进入最终产物，未使用的组件与样式自动剔除。"
                />
                <LuSpace size="sm" align="center">
                  <LuTag variant="primary" size="sm">Primary</LuTag>
                  <LuTag variant="success" size="sm">Success</LuTag>
                  <LuTag variant="warning" size="sm">Warning</LuTag>
                  <LuTag variant="danger" size="sm">Danger</LuTag>
                </LuSpace>
              </LuSpace>
            </template>
          </LuTab>
        </div>
      </div>
    </div>
  </section>

  <section class="page-section">
    <div class="page-container">
      <div class="pillars-grid">
        <article class="pillar-item">
          <h2 class="pillar-title">0 B JS 起步</h2>
          <p class="pillar-desc">保持标准 Vue 3.5 SFC 书写方式，由编译器在构建期剔除虚拟 DOM。纯展示组件产出零运行时脚本，按子路径独立引入，无冗余代码进入产物。</p>
        </article>
        <article class="pillar-item">
          <h2 class="pillar-title">原生 CSS 变量主题</h2>
          <p class="pillar-desc">零原子化框架依赖，全量组件由语义化 --ui-* 与 --lu-* 变量驱动，默认跟随系统深浅色，支持通过 LuConfigProvider 实现局部主题覆盖。</p>
        </article>
        <article class="pillar-item">
          <h2 class="pillar-title">原生浏览器语义优先</h2>
          <p class="pillar-desc">优先采用 &lt;dialog&gt;、Popover API、&lt;details&gt; 等现代浏览器原生能力，配合细粒度事件绑定与无障碍属性，兼顾体积与交互体验。</p>
        </article>
      </div>
    </div>
  </section>

  <section class="page-section">
    <div class="page-container">
      <h2 class="section-heading">快速接入与按需引入</h2>
      <p class="section-lead">
        在 Vite 中注册静态编译插件，并在页面按子路径导入单个组件 SFC；完整配置与主题说明请参阅
        <a href="./guide/index.html">快速上手</a>、<a href="./guide/on-demand.html">按需加载原理</a> 与
        <a href="./guide/custom-theme.html">定制主题</a>。
      </p>
      <div class="quickstart-grid">
        <div class="quickstart-col">
          <LuCodeBlock
            class="quickstart-code"
            title="vite.config.ts · 注册静态编译插件"
            lang="ts"
            :code="VITE_CONFIG_SNIPPET"
            :highlighted-html="viteConfigHtml"
          />
        </div>
        <div class="quickstart-col">
          <LuCodeBlock
            class="quickstart-code"
            title="App.vue · 按需导入组件"
            lang="vue"
            :code="QUICK_START_SNIPPET"
            :highlighted-html="quickStartHtml"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-band {
  padding: 56px 0 52px;
  border-bottom: 1px solid var(--ui-light-border, #ededef);
  background: radial-gradient(640px 260px at 82% 0%, color-mix(in srgb, var(--ui-blue, #2a80eb) 9%, transparent), transparent);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: 44px;
}

.hero-copy { display: flex; flex-direction: column; gap: 18px; }
.hero-brand-row { display: inline-flex; align-items: center; gap: 10px; }
.hero-meta { font-family: var(--ui-font-mono); font-size: 12.5px; color: var(--ui-gray, #767f90); }

.hero-title {
  margin: 0;
  font-family: var(--ui-font-display);
  font-size: clamp(2rem, 3.8vw, 2.75rem);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -0.03em;
  color: var(--ui-heading, #1e2433);
}

.hero-accent { color: var(--ui-blue, #2a80eb); }
.hero-lead { margin: 0; max-width: 52ch; font-size: 15.5px; line-height: 1.7; color: var(--ui-dark, #4c5161); }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 4px; }

.hero-card {
  padding: 20px;
  border: 1px solid var(--ui-border, #d0d0d5);
  border-radius: calc(var(--ui-radius, 4px) + 4px);
  background-color: var(--ui-white, #ffffff);
  box-shadow: var(--ui-shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero-card-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.hero-card-title { font-size: 14px; font-weight: 600; color: var(--ui-heading, #1e2433); }
.stage-stack { display: flex; flex-direction: column; gap: 14px; padding-top: 6px; }

.pillars-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; }
.pillar-item { display: flex; flex-direction: column; gap: 8px; }
.pillar-title { margin: 0; font-family: var(--ui-font-display); font-size: 16px; font-weight: 700; color: var(--ui-heading, #1e2433); }
.pillar-desc { margin: 0; font-size: 14px; line-height: 1.65; color: var(--ui-gray, #767f90); }
.quickstart-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;
}

.quickstart-col {
  min-width: 0;
  display: flex;
}

.quickstart-code {
  width: 100%;
  height: 100%;
}

@media (max-width: 900px) {
  .hero-band { padding: 36px 0; }
  .hero-grid { grid-template-columns: 1fr; gap: 28px; }
  .pillars-grid { grid-template-columns: 1fr; gap: 20px; }
  .quickstart-grid { grid-template-columns: 1fr; gap: 16px; }
}
</style>
