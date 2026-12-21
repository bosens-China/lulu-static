import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CATEGORY_ORDER,
  compileComponentMarkdown,
  loadAllComponentMetas,
  parseComponentFrontmatter,
  parseMarkdownWithDemoDirectives,
} from './markdown-docs'

test('parseMarkdownWithDemoDirectives splits prose and :::demo blocks while ignoring code fences', () => {
  const sample = [
    '简介段落。',
    '',
    '```md',
    ':::demo inside-fence',
    'title: 不应被解析',
    ':::',
    '```',
    '',
    ':::demo variants',
    'title: 语义变体',
    'description: 展示多种语义状态',
    ':::',
    '',
    '## Props',
    '',
    '| 名称 | 说明 |',
    '| :--- | :--- |',
    '| `variant` | 变体 |',
  ].join('\n')

  const chunks = parseMarkdownWithDemoDirectives(sample)
  assert.equal(chunks.length, 3)
  assert.equal(chunks[0].kind, 'markdown')
  assert.ok(chunks[0].markdown.includes(':::demo inside-fence'))
  assert.equal(chunks[1].kind, 'demo')
  if (chunks[1].kind === 'demo') {
    assert.equal(chunks[1].demoId, 'variants')
    assert.equal(chunks[1].title, '语义变体')
    assert.equal(chunks[1].description, '展示多种语义状态')
    assert.equal(chunks[1].file, './demos/variants.vue')
  }
  assert.equal(chunks[2].kind, 'markdown')
  assert.ok(chunks[2].markdown.includes('## Props'))
})

test('parseComponentFrontmatter extracts metadata and body cleanly', () => {
  const raw = [
    '---',
    'name: LuSample',
    'slug: lu-sample',
    'title: 示例',
    'category: 基础',
    'order: 5',
    'tier: 纯静态 · 0 B JS',
    'importPath: "@vue-static-template/lulu/LuSample.vue"',
    'usageCode: "<LuSample />"',
    'summary: "用于单测的示例组件"',
    '---',
    '',
    '正文说明。',
  ].join('\n')

  const { meta, body } = parseComponentFrontmatter('sample', raw)
  assert.equal(meta.name, 'LuSample')
  assert.equal(meta.slug, 'lu-sample')
  assert.equal(meta.order, 5)
  assert.equal(body.trim(), '正文说明。')
})

test('loadAllComponentMetas orders components strictly by CATEGORY_ORDER then order', () => {
  const metas = loadAllComponentMetas()
  assert.equal(metas.length, 54)
  assert.ok(CATEGORY_ORDER.includes('浮层'))

  const layoutNames = metas.filter((m) => m.category === '布局').map((m) => m.name)
  assert.deepEqual(layoutNames, [
    'LuLayout',
    'LuContainer',
    'LuGrid',
    'LuSpace',
    'LuCard',
    'LuDivider',
    'LuScrollbar',
  ])

  const contentNames = metas.filter((m) => m.category === '内容与文档').map((m) => m.name)
  assert.deepEqual(contentNames, [
    'LuProse',
    'LuCodeBlock',
    'LuImage',
    'LuCollapse',
    'LuTimeline',
    'LuSteps',
    'LuCompare',
    'LuDemoBlock',
  ])

  const overlayNames = metas.filter((m) => m.category === '浮层').map((m) => m.name)
  assert.deepEqual(overlayNames, ['LuDrawer', 'LuDialog', 'LuDrop', 'LuPopover'])

  const rank = new Map(CATEGORY_ORDER.map((cat, idx) => [cat, idx]))
  for (let i = 1; i < metas.length; i += 1) {
    const prev = metas[i - 1]
    const curr = metas[i]
    const prevRank = rank.get(prev.category) ?? 999
    const currRank = rank.get(curr.category) ?? 999
    assert.ok(
      prevRank < currRank || (prevRank === currRank && prev.order <= curr.order),
      `Expected ${prev.slug} (${prev.category}#${prev.order}) before ${curr.slug} (${curr.category}#${curr.order})`,
    )
  }
})

test('all 54 component folders have valid index.md, SFC, stories, runnable demos, and unique TOC ids', async () => {
  const metas = loadAllComponentMetas()
  assert.equal(metas.length, 54)

  const compRoot = path.resolve(import.meta.dirname, '../../packages/lulu/src/components')
  for (const meta of metas) {
    const dirPath = path.join(compRoot, meta.dir)
    assert.ok(fs.existsSync(path.join(dirPath, `${meta.name}.vue`)), `missing ${meta.name}.vue`)
    assert.ok(fs.existsSync(path.join(dirPath, `${meta.name}.stories.ts`)), `missing ${meta.name}.stories.ts`)

    const compiled = await compileComponentMarkdown(meta.dir)
    const demoBlocks = compiled.sections.filter((s) => s.kind === 'demo')
    const mdBlocks = compiled.sections.filter((s) => s.kind === 'markdown')
    assert.ok(demoBlocks.length >= 1, `${meta.dir}/index.md should define at least 1 :::demo block`)
    assert.ok(mdBlocks.length >= 2, `${meta.dir}/index.md should contain prose and API tables`)

    assert.ok(compiled.toc.length >= demoBlocks.length + 1, `${meta.dir} should extract TOC entries`)
    const tocIds = compiled.toc.map((entry) => entry.id)
    assert.equal(new Set(tocIds).size, tocIds.length, `${meta.dir} TOC ids must be unique`)

    for (const demo of demoBlocks) {
      if (demo.kind === 'demo') {
        assert.ok(demo.anchorId.length > 0, `${meta.dir}/${demo.demoId} should have anchorId`)
        assert.ok(tocIds.includes(demo.anchorId), `${meta.dir} TOC should include demo ${demo.anchorId}`)
        assert.ok(demo.code.includes('<template>'), `${meta.dir}/${demo.file} should be a valid Vue SFC`)
        assert.ok(demo.highlightedHtml.includes('shiki'), `${meta.dir}/${demo.file} should be Shiki-highlighted`)
      }
    }
    const allMdHtml = mdBlocks.map((b) => (b.kind === 'markdown' ? b.html : '')).join('\n')
    assert.ok(
      /<table class="md-table(?:\s+md-table--api[^"]*)?">/.test(allMdHtml),
      `${meta.dir}/index.md should render Markdown API tables`,
    )
    assert.ok(allMdHtml.includes('md-table--api'), `${meta.dir}/index.md should mark API tables for H5 card layout`)
    assert.ok(allMdHtml.includes('data-api-col="name"'), `${meta.dir}/index.md should annotate API table column roles`)
    assert.ok(/<h2[^>]*\sid="/.test(allMdHtml), `${meta.dir}/index.md should assign id anchors to h2 headings`)
  }
})

test('compileComponentMarkdown applies semantic highlighting to Props, Events, Slots, and CSS Tokens tables', async () => {
  const popoverDoc = await compileComponentMarkdown('popover')
  const html = popoverDoc.sections
    .filter((s) => s.kind === 'markdown')
    .map((s) => s.html)
    .join('\n')

  assert.ok(html.includes('api-badge--prop'), 'Props should be highlighted with api-badge--prop')
  assert.ok(html.includes('api-badge--slot'), 'Slots should be highlighted with api-badge--slot')
  assert.ok(html.includes('api-badge--event'), 'Events should be highlighted with api-badge--event')
  assert.ok(html.includes('api-badge--token'), 'CSS Tokens should be highlighted with api-badge--token')
  assert.ok(html.includes('api-type shiki-inline'), 'TypeScript types should be inline Shiki highlighted')
  assert.ok(html.includes('api-default'), 'Default values should be wrapped in api-default')
  assert.ok(!html.includes('_T'), 'API type highlighting must not leak internal probe identifier _T')
  assert.ok(!html.includes('type _T'), 'API type highlighting must not leak type probe prefix')
})

test('all 8 Guide markdown articles use clean 01..08 numbering, 3 groups, TOC anchors, and copyable code blocks', async () => {
  const { GUIDE_GROUP_ORDER, compileGuideMarkdown, loadAllGuideMetas } = await import('./guide-docs')
  const guides = loadAllGuideMetas()
  assert.equal(guides.length, 8)
  assert.deepEqual(GUIDE_GROUP_ORDER, ['快速开始', '内容与建站', '主题与架构'])
  assert.deepEqual(
    guides.map((g) => g.file),
    [
      '01-getting-started.md',
      '02-on-demand.md',
      '08-markdown-and-blog.md',
      '03-theming.md',
      '04-custom-theme.md',
      '05-config-provider.md',
      '06-architecture.md',
      '07-ai-integration.md',
    ],
  )
  assert.equal(guides[0].slug, 'getting-started')
  assert.equal(guides[0].href, 'index.html')

  for (const guide of guides) {
    assert.ok(GUIDE_GROUP_ORDER.includes(guide.group), `${guide.file} group "${guide.group}" must be in GUIDE_GROUP_ORDER`)
    const compiled = await compileGuideMarkdown(guide.slug)
    assert.ok(/<h2[^>]*\sid="/.test(compiled.html), `${guide.slug} should render anchored h2 headings`)
    assert.ok(compiled.toc.length >= 1, `${guide.slug} should extract TOC entries`)
    const tocIds = compiled.toc.map((entry) => entry.id)
    assert.equal(new Set(tocIds).size, tocIds.length, `${guide.slug} TOC ids must be unique`)
    assert.ok(compiled.html.includes('md-code-wrap'), `${guide.slug} code blocks should wrap in md-code-wrap`)
    assert.ok(compiled.html.includes('md-code-copy'), `${guide.slug} code blocks should include copy button`)
  }
})
