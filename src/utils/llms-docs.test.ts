import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DOCS_SITE_ORIGIN,
  generateLlmsFullText,
  generateLlmsIndex,
  generateLlmsStaticFiles,
  renderComponentRawMarkdown,
  rewriteRelativeDocLinks,
} from './llms-docs'

test('generateLlmsIndex lists all 8 guides, 51 component docs, subpaths, tiers, props, events, and llms-full.txt', () => {
  const index = generateLlmsIndex()
  assert.ok(index.includes(`${DOCS_SITE_ORIGIN}/llms-full.txt`))
  assert.ok(index.includes(`${DOCS_SITE_ORIGIN}/llms/guide/getting-started.md`))
  assert.ok(index.includes(`${DOCS_SITE_ORIGIN}/llms/guide/markdown-and-blog.md`))
  assert.ok(index.includes(`${DOCS_SITE_ORIGIN}/llms/guide/ai-integration.md`))
  assert.ok(index.includes(`${DOCS_SITE_ORIGIN}/llms/components/lu-button.md`))
  assert.ok(index.includes(`${DOCS_SITE_ORIGIN}/llms/components/lu-config-provider.md`))
  assert.ok(index.includes('组件文档（51 个）'))
  assert.ok(index.includes('@vue-static-template/lulu/utils/theme'))
  assert.ok(index.includes('@vue-static-template/lulu/types'))
  assert.ok(index.includes('[纯静态 · 0 B JS]'))
  assert.ok(index.includes('Props:'))
  assert.ok(index.includes('Events:'))
  assert.ok(index.includes('`clearable`'))
  assert.ok(index.includes('`indexUrl`'))
})

test('generateLlmsFullText expands :::demo directives and normalizes LF line endings', () => {
  const full = generateLlmsFullText()
  assert.ok(!/^:::demo\b/m.test(full), 'llms-full.txt must expand all :::demo directive blocks')
  assert.ok(!full.includes('\r\n'), 'llms-full.txt should use normalized LF line endings')
  assert.ok(full.includes('```vue'), 'llms-full.txt should embed runnable Vue demo code')
  assert.ok(full.includes('# LuButton（按钮）'))
  assert.ok(full.includes('# 接入 AI'))
})

test('generateLlmsStaticFiles rewrites relative guide/component links to absolute URLs without 404 paths', () => {
  const files = generateLlmsStaticFiles()
  const keys = Object.keys(files)
  assert.equal(keys.length, 2 + 8 + 51)
  assert.equal(files['llms.txt'].contentType, 'text/plain; charset=utf-8')
  assert.equal(files['llms-full.txt'].contentType, 'text/plain; charset=utf-8')
  assert.equal(files['llms/guide/ai-integration.md'].contentType, 'text/markdown; charset=utf-8')
  assert.equal(files['llms/components/lu-button.md'].contentType, 'text/markdown; charset=utf-8')
  assert.ok(!files['llms/components/lu-button.md'].content.includes(':::demo'))

  for (const key of keys) {
    assert.ok(!files[key].content.includes('\r\n'), `${key} should normalize LF line endings`)
    if (key.startsWith('llms/guide/') || key.startsWith('llms/components/')) {
      assert.ok(
        !/\]\(\.\.?\/[^)\s]+\.html(?:[#)])/.test(files[key].content),
        `${key} must not contain unresolved relative .html links`,
      )
    }
  }

  assert.equal(
    rewriteRelativeDocLinks('[按需](./on-demand.html) [总览](../components/index.html) [按钮](../components/lu-button.html#props)', 'guide'),
    `[按需](${DOCS_SITE_ORIGIN}/llms/guide/on-demand.md) [总览](${DOCS_SITE_ORIGIN}/components/index.html) [按钮](${DOCS_SITE_ORIGIN}/llms/components/lu-button.md#props)`,
  )
})

test('renderComponentRawMarkdown rejects path traversal and missing demo files', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'lulu-llms-test-'))
  try {
    const compDir = path.join(tmpRoot, 'bad')
    fs.mkdirSync(compDir, { recursive: true })
    const meta = {
      dir: 'bad',
      name: 'LuBad',
      slug: 'lu-bad',
      title: '测试',
      category: '基础' as const,
      order: 1,
      tier: '纯静态 · 0 B JS',
      importPath: '@vue-static-template/lulu/LuBad.vue',
      usageCode: '<LuBad />',
      summary: '测试',
    }

    fs.writeFileSync(
      path.join(compDir, 'index.md'),
      '---\nname: LuBad\n---\n\n:::demo escape\ntitle: Escape\nfile: ../../package.json\n:::\n',
    )
    assert.throws(() => renderComponentRawMarkdown(meta, tmpRoot), /escapes component directory/)

    fs.writeFileSync(
      path.join(compDir, 'index.md'),
      '---\nname: LuBad\n---\n\n:::demo missing\ntitle: Missing\n:::\n',
    )
    assert.throws(() => renderComponentRawMarkdown(meta, tmpRoot), /Missing demo file/)
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true })
  }
})
