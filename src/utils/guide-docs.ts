import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import {
  createMarkdownRenderer,
  createSlugger,
  getDocsHighlighter,
  highlightApiTables,
  type TocItem,
} from './markdown-docs'

export type GuideGroup = '快速开始' | '内容与建站' | '主题与架构'

export const GUIDE_GROUP_ORDER: readonly GuideGroup[] = [
  '快速开始',
  '内容与建站',
  '主题与架构',
]

export interface GuideMeta {
  readonly file: string
  readonly slug: string
  readonly href: string
  readonly title: string
  readonly group: GuideGroup
  readonly order: number
  readonly summary: string
  readonly isIndex: boolean
}

export interface CompiledGuideDoc {
  readonly meta: GuideMeta
  readonly html: string
  readonly toc: readonly TocItem[]
}

const GUIDE_ROOT = path.resolve(import.meta.dirname, '../content/guide')

const GUIDE_GROUP_RANK = new Map<string, number>(
  GUIDE_GROUP_ORDER.map((group, index) => [group, index]),
)

export function parseGuideFrontmatter(file: string, rawMarkdown: string): { meta: GuideMeta; body: string } {
  const parsed = matter(rawMarkdown)
  const d = parsed.data as Record<string, unknown>
  const slug = String(d.slug ?? file.replace(/\.md$/, ''))
  const isIndex = slug === 'getting-started'
  const meta: GuideMeta = {
    file,
    slug,
    href: isIndex ? 'index.html' : `${slug}.html`,
    title: String(d.title ?? slug),
    group: (d.group as GuideGroup) ?? '快速开始',
    order: Number(d.order ?? 999),
    summary: String(d.summary ?? ''),
    isIndex,
  }
  return { meta, body: parsed.content }
}

export function loadAllGuideMetas(guideRoot = GUIDE_ROOT): GuideMeta[] {
  const entries = fs.readdirSync(guideRoot, { withFileTypes: true })
  const list: GuideMeta[] = []
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) {
      continue
    }
    const raw = fs.readFileSync(path.join(guideRoot, entry.name), 'utf8')
    const { meta } = parseGuideFrontmatter(entry.name, raw)
    list.push(meta)
  }
  return list.sort((a, b) => {
    const groupDiff = (GUIDE_GROUP_RANK.get(a.group) ?? 999) - (GUIDE_GROUP_RANK.get(b.group) ?? 999)
    return groupDiff || a.order - b.order || a.slug.localeCompare(b.slug)
  })
}

export async function compileGuideMarkdown(slug: string, guideRoot = GUIDE_ROOT): Promise<CompiledGuideDoc> {
  const metas = loadAllGuideMetas(guideRoot)
  const target = metas.find((item) => item.slug === slug)
  if (!target) {
    throw new Error(`[guide-docs] Guide "${slug}" not found in ${guideRoot}`)
  }
  const raw = fs.readFileSync(path.join(guideRoot, target.file), 'utf8')
  const { meta, body } = parseGuideFrontmatter(target.file, raw)
  const highlighter = await getDocsHighlighter()
  const slugger = createSlugger()
  const toc: TocItem[] = []
  const renderer = createMarkdownRenderer(highlighter, { slugger, toc })
  const html = highlightApiTables(renderer.render(body), highlighter)
  return { meta, html, toc }
}
