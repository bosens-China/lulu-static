import fs from 'node:fs'
import path from 'node:path'
import {
  CATEGORY_ORDER,
  loadAllComponentMetas,
  parseComponentFrontmatter,
  parseMarkdownWithDemoDirectives,
  type ComponentMeta,
} from './markdown-docs'
import { GUIDE_GROUP_ORDER, loadAllGuideMetas, parseGuideFrontmatter, type GuideMeta } from './guide-docs'

export const DOCS_SITE_ORIGIN = 'https://bosens-china.github.io/lulu-static'

const GUIDE_ROOT = path.resolve(import.meta.dirname, '../content/guide')
const COMPONENTS_ROOT = path.resolve(import.meta.dirname, '../../packages/lulu/src/components')

function normalizeLineEndings(text: string): string {
  return text.replace(/\r\n/g, '\n')
}

/**
 * Rewrite relative HTML links inside Markdown prose to absolute online doc/llms URLs
 * so AI agents fetching `/llms/guide/*.md` or `/llms/components/*.md` never hit 404s.
 */
export function rewriteRelativeDocLinks(markdown: string, scope: 'guide' | 'component'): string {
  return markdown.replace(/\]\(((?:\.\.?\/)[^)\s]+)\)/g, (_match, rawHref: string) => {
    const [hrefPath, hash = ''] = rawHref.split('#')
    const hashSuffix = hash ? `#${hash}` : ''

    if (scope === 'guide') {
      if (hrefPath === './index.html') {
        return `](${DOCS_SITE_ORIGIN}/llms/guide/getting-started.md${hashSuffix})`
      }
      const sameGuide = hrefPath.match(/^\.\/([a-z0-9-]+)\.html$/i)
      if (sameGuide) {
        return `](${DOCS_SITE_ORIGIN}/llms/guide/${sameGuide[1]}.md${hashSuffix})`
      }
      if (hrefPath === '../components/index.html') {
        return `](${DOCS_SITE_ORIGIN}/components/index.html${hashSuffix})`
      }
      const compLink = hrefPath.match(/^\.\.\/components\/([a-z0-9-]+)\.html$/i)
      if (compLink) {
        return `](${DOCS_SITE_ORIGIN}/llms/components/${compLink[1]}.md${hashSuffix})`
      }
      const rootHtml = hrefPath.match(/^\.\.\/([a-z0-9-]+)\.html$/i)
      if (rootHtml) {
        return `](${DOCS_SITE_ORIGIN}/${rootHtml[1]}.html${hashSuffix})`
      }
    } else {
      const sameComp = hrefPath.match(/^\.\/([a-z0-9-]+)\.html$/i)
      if (sameComp) {
        if (sameComp[1] === 'index') {
          return `](${DOCS_SITE_ORIGIN}/components/index.html${hashSuffix})`
        }
        return `](${DOCS_SITE_ORIGIN}/llms/components/${sameComp[1]}.md${hashSuffix})`
      }
      const guideLink = hrefPath.match(/^\.\.\/guide\/([a-z0-9-]+)\.html$/i)
      if (guideLink) {
        const slug = guideLink[1] === 'index' ? 'getting-started' : guideLink[1]
        return `](${DOCS_SITE_ORIGIN}/llms/guide/${slug}.md${hashSuffix})`
      }
    }

    return `](${rawHref})`
  })
}

export function renderGuideRawMarkdown(meta: GuideMeta, guideRoot = GUIDE_ROOT): string {
  const raw = normalizeLineEndings(fs.readFileSync(path.join(guideRoot, meta.file), 'utf8'))
  const { body } = parseGuideFrontmatter(meta.file, raw)
  const rewrittenBody = rewriteRelativeDocLinks(body.trim(), 'guide')
  const lines = [
    `# ${meta.title}`,
    '',
    `> ${meta.summary}`,
    '',
    `- 分类：${meta.group}`,
    `- 页面地址：${DOCS_SITE_ORIGIN}/guide/${meta.href}`,
    '',
    rewrittenBody,
    '',
  ]
  return lines.join('\n')
}

export function renderComponentRawMarkdown(
  meta: ComponentMeta,
  componentsRoot = COMPONENTS_ROOT,
): string {
  const dirPath = path.resolve(componentsRoot, meta.dir)
  const raw = normalizeLineEndings(fs.readFileSync(path.join(dirPath, 'index.md'), 'utf8'))
  const { body } = parseComponentFrontmatter(meta.dir, raw)
  const chunks = parseMarkdownWithDemoDirectives(body)

  const parts: string[] = [
    `# ${meta.name}（${meta.title}）`,
    '',
    `> ${meta.summary}`,
    '',
    `- 分类：${meta.category}`,
    `- 运行时分层：${meta.tier}`,
    `- 引入路径：\`import ${meta.name} from '${meta.importPath}'\``,
    `- 文档地址：${DOCS_SITE_ORIGIN}/components/${meta.slug}.html`,
    '',
  ]

  for (const chunk of chunks) {
    if (chunk.kind === 'markdown') {
      const trimmed = rewriteRelativeDocLinks(chunk.markdown.trim(), 'component')
      if (trimmed) {
        parts.push(trimmed, '')
      }
      continue
    }

    const demoPath = path.resolve(dirPath, chunk.file)
    const rel = path.relative(dirPath, demoPath)
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      throw new Error(`[llms-docs] Demo path escapes component directory: ${meta.dir}/${chunk.file}`)
    }
    if (!fs.existsSync(demoPath)) {
      throw new Error(`[llms-docs] Missing demo file "${chunk.file}" referenced by ${meta.dir}/index.md`)
    }
    const code = normalizeLineEndings(fs.readFileSync(demoPath, 'utf8')).trim()
    parts.push(`### ${chunk.title}`, '')
    if (chunk.description) {
      parts.push(chunk.description, '')
    }
    parts.push('```vue', code, '```', '')
  }

  return `${parts.join('\n').trim()}\n`
}

export interface ComponentApiSummary {
  props: string[]
  events: string[]
}

/**
 * Extract concise Prop & Event names from a component's Markdown API tables
 * so `/llms.txt` provides an immediate at-a-glance reference alongside full `.md` links.
 */
export function extractComponentApiSummary(markdown: string): ComponentApiSummary {
  const props: string[] = []
  const events: string[] = []
  let section: 'none' | 'props' | 'events' = 'none'

  for (const rawLine of normalizeLineEndings(markdown).split('\n')) {
    const line = rawLine.trim()
    if (/^##\s+(?:Lu\w+\s+)?Props\b/i.test(line)) {
      section = 'props'
      continue
    }
    if (/^##\s+(?:Lu\w+\s+)?Events\b/i.test(line)) {
      section = 'events'
      continue
    }
    if (/^##\s+/.test(line)) {
      section = 'none'
      continue
    }
    if (section === 'none' || !line.startsWith('|')) {
      continue
    }
    const firstCell = line.split('|')[1]?.trim() ?? ''
    const codeMatch = firstCell.match(/^`([^`]+)`$/)
    if (!codeMatch) {
      continue
    }
    const name = codeMatch[1].trim()
    if (section === 'props') {
      if (!props.includes(name)) props.push(name)
    } else if (section === 'events') {
      if (!events.includes(name)) events.push(name)
    }
  }

  return { props, events }
}

export function generateLlmsIndex(
  guideRoot = GUIDE_ROOT,
  componentsRoot = COMPONENTS_ROOT,
): string {
  const guides = loadAllGuideMetas(guideRoot)
  const components = loadAllComponentMetas(componentsRoot)

  const lines: string[] = [
    '# LuLu Static (`@vue-static-template/lulu`)',
    '',
    `> 面向 \`vite-plugin-vue-static\`（Vue Static Template）打造的零 VDOM Vue 3.5 SFC 组件库，提供 ${components.length} 篇组件文档（54 个按需导出组件）、原生 CSS 变量亮暗双色主题与 0 B JS 静态基线。`,
    '',
    '## 快速导航',
    '',
    `- [文档站首页](${DOCS_SITE_ORIGIN}/): 组件库概览与实时交互预览`,
    `- [组件总览](${DOCS_SITE_ORIGIN}/components/index.html): 浏览全部 ${components.length} 篇组件文档目录`,
    `- [全站完整文档（llms-full.txt）](${DOCS_SITE_ORIGIN}/llms-full.txt): 包含全部使用指南与 ${components.length} 篇组件文档的完整 Markdown、示例源码与 API 表`,
    `- [GitHub 仓库](https://github.com/bosens-China/lulu-static): 源码、Issue 与内置 Agent Skill（\`skills/lulu-static/SKILL.md\`）`,
    '',
    '## 非组件子路径与零 VDOM 约束',
    '',
    '- 样式令牌：`@vue-static-template/lulu/tokens.css`（三层 `--ui-*` / `--lu-*` 原生 CSS 变量，在根布局引入一次）；可选文档排版样式：`@vue-static-template/lulu/prose.css`',
    '- 纯类型入口：`@vue-static-template/lulu/types`（零运行时且不引用 `.vue`，可直接供独立 `tsc --noEmit` 消费）',
    '- 预编译 Composable（`.js` + `.d.ts`）：`@vue-static-template/lulu/composables/useTheme`、`@vue-static-template/lulu/composables/useLightTip`、`@vue-static-template/lulu/composables/useClipboard`',
    '- 预编译工具（`.js` + `.d.ts`，支持 Node 22+ `vite.config.ts` 直接导入）：`@vue-static-template/lulu/utils/theme`（`buildThemeInitScript`）、`utils/config`、`utils/icons`、`utils/layout`、`utils/light-tip`、`utils/clipboard`、`utils/prose`、`utils/toc`、`utils/pagination`、`utils/table`、`utils/validate`、`utils/form-rules`、`utils/standard-schema`、`utils/range`、`utils/display`、`utils/command`',
    '- 动静与编译约束：仅使用 `<script setup lang="ts">` 与 Vue 3.5 短写指令（`:attr` / `@event` / `#slot` / `v-model`）；禁用 `withDefaults`、Options API、`reactive`、`onMounted`、`<Teleport>`/`<Transition>`/`<KeepAlive>`/`<component :is>` 及 CSS 预处理器；标注「纯静态 · 0 B JS」的组件编译期产出 0 字节客户端脚本，标注「细粒度交互 JS」的组件按需产出原生 DOM 绑定脚本。',
    '',
    '## 使用指南',
    '',
  ]

  for (const group of GUIDE_GROUP_ORDER) {
    const groupItems = guides.filter((item) => item.group === group)
    if (groupItems.length === 0) {
      continue
    }
    lines.push(`### ${group}`, '')
    for (const guide of groupItems) {
      lines.push(
        `- [${guide.title}](${DOCS_SITE_ORIGIN}/llms/guide/${guide.slug}.md): ${guide.summary}`,
      )
    }
    lines.push('')
  }

  lines.push(`## 组件文档（${components.length} 个）`, '')

  for (const category of CATEGORY_ORDER) {
    const items = components.filter((item) => item.category === category)
    if (items.length === 0) {
      continue
    }
    lines.push(`### ${category}`, '')
    for (const item of items) {
      const rawDoc = fs.readFileSync(path.join(componentsRoot, item.dir, 'index.md'), 'utf8')
      const { body } = parseComponentFrontmatter(item.dir, rawDoc)
      const api = extractComponentApiSummary(body)
      const apiParts = [`[${item.tier}]`, `\`${item.importPath}\``]
      if (api.props.length > 0) {
        apiParts.push(`Props: ${api.props.map((p) => `\`${p}\``).join(', ')}`)
      }
      if (api.events.length > 0) {
        apiParts.push(`Events: ${api.events.map((e) => `\`${e}\``).join(', ')}`)
      }
      lines.push(
        `- [${item.name}（${item.title}）](${DOCS_SITE_ORIGIN}/llms/components/${item.slug}.md): ${item.summary} — ${apiParts.join(' · ')}`,
      )
    }
    lines.push('')
  }

  return `${lines.join('\n').trim()}\n`
}

export function generateLlmsFullText(
  guideRoot = GUIDE_ROOT,
  componentsRoot = COMPONENTS_ROOT,
): string {
  const guides = loadAllGuideMetas(guideRoot)
  const components = loadAllComponentMetas(componentsRoot)

  const sections: string[] = [
    '# LuLu Static (`@vue-static-template/lulu`) — 完整文档',
    '',
    `> 在线索引：${DOCS_SITE_ORIGIN}/llms.txt`,
    `> 在线文档：${DOCS_SITE_ORIGIN}/`,
    `> 安装命令：\`pnpm add @vue-static-template/lulu\``,
    '',
    '---',
    '',
    '## 第一部分：使用指南',
    '',
  ]

  for (const guide of guides) {
    sections.push(renderGuideRawMarkdown(guide, guideRoot).trim(), '', '---', '')
  }

  sections.push(`## 第二部分：组件参考（${components.length} 个）`, '')

  for (const item of components) {
    sections.push(renderComponentRawMarkdown(item, componentsRoot).trim(), '', '---', '')
  }

  return `${sections.join('\n').trim()}\n`
}

export function generateLlmsStaticFiles(
  guideRoot = GUIDE_ROOT,
  componentsRoot = COMPONENTS_ROOT,
): Record<string, { content: string; contentType: string }> {
  const files: Record<string, { content: string; contentType: string }> = {
    'llms.txt': {
      content: generateLlmsIndex(guideRoot, componentsRoot),
      contentType: 'text/plain; charset=utf-8',
    },
    'llms-full.txt': {
      content: generateLlmsFullText(guideRoot, componentsRoot),
      contentType: 'text/plain; charset=utf-8',
    },
  }

  for (const guide of loadAllGuideMetas(guideRoot)) {
    files[`llms/guide/${guide.slug}.md`] = {
      content: renderGuideRawMarkdown(guide, guideRoot),
      contentType: 'text/markdown; charset=utf-8',
    }
  }

  for (const item of loadAllComponentMetas(componentsRoot)) {
    files[`llms/components/${item.slug}.md`] = {
      content: renderComponentRawMarkdown(item, componentsRoot),
      contentType: 'text/markdown; charset=utf-8',
    }
  }

  return files
}
