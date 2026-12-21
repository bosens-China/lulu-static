import type { LuCommandItem } from '@vue-static-template/lulu/types'
import { loadAllGuideMetas } from './guide-docs'
import { loadAllComponentMetas } from './markdown-docs'

export function buildSiteCommandIndex(): LuCommandItem[] {
  const guides = loadAllGuideMetas()
  const components = loadAllComponentMetas()

  return [
    ...guides.map((guide) => ({
      id: `guide-${guide.slug}`,
      title: guide.title,
      subtitle: guide.summary,
      group: '使用指南',
      href: `./guide/${guide.href}`,
      keywords: `guide 指南 ${guide.slug} ${guide.title} ${guide.group}`,
    })),
    {
      id: 'overview-all',
      title: `组件总览（全部 ${components.length} 个组件）`,
      subtitle: '浏览全部可视化预览卡片与分类目录',
      group: '快速导航',
      href: './components/index.html',
      keywords: 'all components overview 总览 全部 组件',
    },
    ...components.map((item) => ({
      id: item.slug,
      title: `${item.name} · ${item.title}`,
      subtitle: item.summary,
      group: item.category,
      href: `./components/${item.slug}.html`,
      keywords: `${item.slug} ${item.name} ${item.title} ${item.category}`,
    })),
  ]
}

export function generateSiteCommandIndexJson(): string {
  return JSON.stringify(buildSiteCommandIndex())
}
