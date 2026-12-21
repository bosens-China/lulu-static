import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import { createHighlighter, type Highlighter } from 'shiki'
import { highlightApiTables } from './api-table-highlight'

export type ComponentCategory =
  | '基础'
  | '布局'
  | '导航'
  | '表单'
  | '内容与文档'
  | '数据与营销'
  | '浮层'
  | '反馈'

export const CATEGORY_ORDER: readonly ComponentCategory[] = [
  '基础',
  '布局',
  '导航',
  '表单',
  '内容与文档',
  '数据与营销',
  '浮层',
  '反馈',
]

export interface TocItem {
  readonly id: string
  readonly title: string
  readonly level: 2 | 3
}

export interface ComponentMeta {
  readonly dir: string
  readonly name: string
  readonly slug: string
  readonly title: string
  readonly category: ComponentCategory
  readonly order: number
  readonly tier: string
  readonly importPath: string
  readonly usageCode: string
  readonly summary: string
}

export interface MarkdownSectionBlock {
  readonly kind: 'markdown'
  readonly html: string
}

export interface DemoSectionBlock {
  readonly kind: 'demo'
  readonly demoId: string
  readonly anchorId: string
  readonly title: string
  readonly description: string
  readonly file: string
  readonly code: string
  readonly highlightedHtml: string
}

export type DocSectionBlock = MarkdownSectionBlock | DemoSectionBlock

export interface RawDemoDirective {
  readonly kind: 'demo'
  readonly demoId: string
  readonly title: string
  readonly description: string
  readonly file: string
}

export interface RawMarkdownChunk {
  readonly kind: 'markdown'
  readonly markdown: string
}

export type RawDocChunk = RawMarkdownChunk | RawDemoDirective

export interface CompiledComponentDoc {
  readonly meta: ComponentMeta
  readonly sections: readonly DocSectionBlock[]
  readonly toc: readonly TocItem[]
}

const COMPONENTS_ROOT = path.resolve(import.meta.dirname, '../../packages/lulu/src/components')
const SUPPORTED_LANGS = ['vue', 'ts', 'typescript', 'js', 'javascript', 'css', 'html', 'bash', 'shell', 'json', 'md', 'yaml'] as const

let highlighterPromise: Promise<Highlighter> | null = null

export function getDocsHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-light', 'github-dark'],
      langs: [...SUPPORTED_LANGS],
    })
  }
  return highlighterPromise
}

export async function highlightCodeBlock(code: string, lang = 'vue'): Promise<string> {
  const highlighter = await getDocsHighlighter()
  const normalized = lang.trim().toLowerCase()
  const safeLang = (SUPPORTED_LANGS as readonly string[]).includes(normalized) ? normalized : 'vue'
  return highlighter.codeToHtml(code.trimEnd(), {
    lang: safeLang,
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
    defaultColor: false,
  })
}

export function createSlugger(): (raw: string, fallback?: string) => string {
  const seen = new Map<string, number>()
  return (raw: string, fallback = 'section') => {
    const cleaned = raw
      .replace(/<[^>]+>/g, '')
      .replace(/`/g, '')
      .trim()
      .toLowerCase()
      .replace(/[^\u4e00-\u9fffa-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    const base = cleaned || fallback
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    return count === 0 ? base : `${base}-${count + 1}`
  }
}

/**
 * Splits a Markdown document body into alternating Markdown prose chunks
 * and `:::demo <id> ... :::` interactive demo directives.
 */
export function parseMarkdownWithDemoDirectives(body: string): RawDocChunk[] {
  const lines = body.replace(/\r\n/g, '\n').split('\n')
  const chunks: RawDocChunk[] = []
  let mdBuffer: string[] = []
  let inFence = false

  const flushMd = () => {
    const content = mdBuffer.join('\n').trim()
    if (content.length > 0) {
      chunks.push({ kind: 'markdown', markdown: content })
    }
    mdBuffer = []
  }

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    if (/^\s*```/.test(line)) {
      inFence = !inFence
      mdBuffer.push(line)
      continue
    }

    if (!inFence) {
      const openMatch = line.match(/^:::demo\s+([a-zA-Z0-9_-]+)(?:\s+(.*))?$/)
      if (openMatch) {
        flushMd()
        const demoId = openMatch[1]
        const inlineMeta = (openMatch[2] ?? '').trim()
        let title = inlineMeta || demoId
        let description = ''
        let file = `./demos/${demoId}.vue`

        let j = i + 1
        while (j < lines.length && !/^\s*:::\s*$/.test(lines[j])) {
          const kv = lines[j].match(/^\s*([a-zA-Z]+)\s*:\s*(.*)$/)
          if (kv) {
            const key = kv[1].toLowerCase()
            const val = kv[2].trim()
            if (key === 'title') {
              title = val
            } else if (key === 'description' || key === 'desc') {
              description = val
            } else if (key === 'file' || key === 'src') {
              file = val
            }
          }
          j += 1
        }
        chunks.push({ kind: 'demo', demoId, title, description, file })
        i = j
        continue
      }
    }

    mdBuffer.push(line)
  }

  flushMd()
  return chunks
}

export interface MarkdownRendererOptions {
  readonly slugger?: (raw: string, fallback?: string) => string
  readonly toc?: TocItem[]
}

export function createMarkdownRenderer(
  highlighter: Highlighter,
  options: MarkdownRendererOptions = {},
): InstanceType<typeof MarkdownIt> {
  const slugger = options.slugger ?? createSlugger()
  const toc = options.toc

  const md = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: false,
    highlight(str, lang) {
      const normalized = (lang || 'vue').trim().toLowerCase()
      const safeLang = (SUPPORTED_LANGS as readonly string[]).includes(normalized) ? normalized : 'vue'
      return highlighter.codeToHtml(str.trimEnd(), {
        lang: safeLang,
        themes: {
          light: 'github-light',
          dark: 'github-dark',
        },
        defaultColor: false,
      })
    },
  })

  const defaultHeadingOpen =
    md.renderer.rules.heading_open ??
    ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts))

  md.renderer.rules.heading_open = (tokens, idx, opts, env, self) => {
    const token = tokens[idx]
    if (token.tag === 'h2' || token.tag === 'h3') {
      const inlineToken = tokens[idx + 1]
      const rawTitle = inlineToken?.children
        ? inlineToken.children
            .filter((child) => child.type === 'text' || child.type === 'code_inline')
            .map((child) => child.content)
            .join('')
            .trim()
        : (inlineToken?.content ?? '').trim()
      if (rawTitle) {
        const id = slugger(rawTitle, token.tag)
        token.attrSet('id', id)
        if (toc) {
          toc.push({
            id,
            title: rawTitle,
            level: token.tag === 'h2' ? 2 : 3,
          })
        }
      }
    }
    return defaultHeadingOpen(tokens, idx, opts, env, self)
  }

  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx]
    const langToken = token.info.trim().split(/\s+/)[0] || 'vue'
    const normalized = langToken.toLowerCase()
    const safeLang = (SUPPORTED_LANGS as readonly string[]).includes(normalized) ? normalized : 'vue'
    const codeHtml = highlighter.codeToHtml(token.content.trimEnd(), {
      lang: safeLang,
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    })
    return `<div class="md-code-wrap"><button type="button" class="md-code-copy" data-md-copy="true" aria-label="复制代码"><span class="md-code-copy-label">复制</span></button>${codeHtml}</div>`
  }

  md.renderer.rules.table_open = () => '<div class="md-table-wrap"><table class="md-table">'
  md.renderer.rules.table_close = () => '</table></div>'
  return md
}

export function parseComponentFrontmatter(dir: string, rawMarkdown: string): { meta: ComponentMeta; body: string } {
  const parsed = matter(rawMarkdown)
  const d = parsed.data as Record<string, unknown>
  const meta: ComponentMeta = {
    dir,
    name: String(d.name ?? ''),
    slug: String(d.slug ?? `lu-${dir}`),
    title: String(d.title ?? ''),
    category: (d.category as ComponentCategory) ?? '基础',
    order: Number(d.order ?? 999),
    tier: String(d.tier ?? '纯静态 · 0 B JS'),
    importPath: String(d.importPath ?? ''),
    usageCode: String(d.usageCode ?? ''),
    summary: String(d.summary ?? ''),
  }
  return { meta, body: parsed.content }
}

const CATEGORY_RANK = new Map<ComponentCategory, number>(
  CATEGORY_ORDER.map((category, index) => [category, index]),
)

export function loadAllComponentMetas(componentsRoot = COMPONENTS_ROOT): ComponentMeta[] {
  const entries = fs.readdirSync(componentsRoot, { withFileTypes: true })
  const list: ComponentMeta[] = []
  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue
    }
    const mdPath = path.join(componentsRoot, entry.name, 'index.md')
    if (!fs.existsSync(mdPath)) {
      continue
    }
    const raw = fs.readFileSync(mdPath, 'utf8')
    const { meta } = parseComponentFrontmatter(entry.name, raw)
    list.push(meta)
  }
  return list.sort((a, b) => {
    const catDiff = (CATEGORY_RANK.get(a.category) ?? 999) - (CATEGORY_RANK.get(b.category) ?? 999)
    return catDiff || a.order - b.order || a.slug.localeCompare(b.slug)
  })
}

export { highlightApiTables }

export async function compileComponentMarkdown(
  dir: string,
  componentsRoot = COMPONENTS_ROOT,
): Promise<CompiledComponentDoc> {
  const compDir = path.join(componentsRoot, dir)
  const mdPath = path.join(compDir, 'index.md')
  const raw = fs.readFileSync(mdPath, 'utf8')
  const { meta, body } = parseComponentFrontmatter(dir, raw)
  const highlighter = await getDocsHighlighter()
  const slugger = createSlugger()
  const toc: TocItem[] = []
  const mdRenderer = createMarkdownRenderer(highlighter, { slugger, toc })
  const rawChunks = parseMarkdownWithDemoDirectives(body)

  const sections: DocSectionBlock[] = []
  for (const chunk of rawChunks) {
    if (chunk.kind === 'markdown') {
      sections.push({
        kind: 'markdown',
        html: highlightApiTables(mdRenderer.render(chunk.markdown), highlighter),
      })
    } else {
      const demoFilePath = path.resolve(compDir, chunk.file)
      if (!fs.existsSync(demoFilePath)) {
        throw new Error(`[markdown-docs] Missing demo file "${chunk.file}" referenced by "${dir}/index.md"`)
      }
      const code = fs.readFileSync(demoFilePath, 'utf8').trimEnd()
      const highlightedHtml = await highlightCodeBlock(code, 'vue')
      const anchorId = slugger(`demo-${chunk.demoId}`, `demo-${chunk.demoId}`)
      toc.push({
        id: anchorId,
        title: chunk.title,
        level: 3,
      })
      sections.push({
        kind: 'demo',
        demoId: chunk.demoId,
        anchorId,
        title: chunk.title,
        description: chunk.description,
        file: chunk.file,
        code,
        highlightedHtml,
      })
    }
  }

  return { meta, sections, toc }
}
