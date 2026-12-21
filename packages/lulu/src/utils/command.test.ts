import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  clearCommandIndexCache,
  fetchCommandIndex,
  isSafeCommandHref,
  normalizeCommandItems,
  resolveCommandHref,
} from './command'

test('command helpers validate safe hrefs, resolve relative prefixes, normalize payloads, and cache fetched index', async () => {
  assert.equal(isSafeCommandHref('/guide/theming.html'), true)
  assert.equal(isSafeCommandHref('./lu-button.html'), true)
  assert.equal(isSafeCommandHref('https://example.com/post'), true)
  assert.equal(isSafeCommandHref('javascript:alert(1)'), false)
  assert.equal(isSafeCommandHref('//evil.example/x'), false)
  assert.equal(isSafeCommandHref('/\\evil.example/x'), false)

  assert.equal(resolveCommandHref('./components/lu-button.html', './'), './components/lu-button.html')
  assert.equal(resolveCommandHref('./components/lu-button.html', '../'), '../components/lu-button.html')
  assert.equal(resolveCommandHref('./guide/index.html', '../'), '../guide/index.html')
  assert.equal(resolveCommandHref('components/lu-button.html', '../'), '../components/lu-button.html')
  assert.equal(resolveCommandHref('./components/lu-button.html', '/lulu-static/'), '/lulu-static/components/lu-button.html')
  assert.equal(resolveCommandHref('https://example.com/docs', '../'), 'https://example.com/docs')
  assert.equal(resolveCommandHref('#props', '../'), '#props')
  assert.equal(resolveCommandHref('/guide/theming.html', '../'), '/guide/theming.html')
  assert.equal(resolveCommandHref('javascript:alert(1)', '../'), '')
  assert.equal(resolveCommandHref('//evil.example/x', '../'), '')

  const fromArray = normalizeCommandItems([
    { id: 'p1', title: 'Hello', group: '文章', href: '/p1' },
    { title: 'Fallback Group' },
    { title: '   ' },
  ])
  assert.equal(fromArray.length, 2)
  assert.equal(fromArray[1].group, '结果')

  const fromWrapped = normalizeCommandItems({
    items: [{ id: 'p2', title: 'Wrapped', group: '指南', subtitle: 'Desc' }],
  })
  assert.equal(fromWrapped.length, 1)
  assert.equal(fromWrapped[0].id, 'p2')

  clearCommandIndexCache()
  const prevFetch = globalThis.fetch
  let calls = 0
  globalThis.fetch = (async () => {
    calls += 1
    return {
      ok: true,
      status: 200,
      json: async () => ({ items: [{ id: 'a', title: 'Async Item', group: '博客' }] }),
    } as Response
  }) as typeof fetch

  try {
    const first = await fetchCommandIndex('/search-index.json')
    const second = await fetchCommandIndex('/search-index.json')
    assert.equal(calls, 1)
    assert.equal(first.length, 1)
    assert.equal(second[0].title, 'Async Item')
  } finally {
    clearCommandIndexCache()
    globalThis.fetch = prevFetch
  }
})

test('compiled dist exports work natively and types.d.ts never references .vue files', async () => {
  const typesDtsPath = path.resolve(import.meta.dirname, '../../dist/types.d.ts')
  const content = fs.readFileSync(typesDtsPath, 'utf8')
  assert.ok(!/\.vue['"]/.test(content), 'packages/lulu/dist/types.d.ts must not reference .vue files')
  assert.ok(content.includes('export interface LuCommandItem'))
  assert.ok(content.includes('export interface LuSegmentedOption'))

  const themeDistUrl = new URL('../../dist/utils/theme.js', import.meta.url)
  const themeMod = (await import(themeDistUrl.href)) as { buildThemeInitScript: () => string }
  assert.equal(typeof themeMod.buildThemeInitScript, 'function')
  assert.ok(themeMod.buildThemeInitScript().includes('lulu-theme-mode'))

  const compRoot = path.resolve(import.meta.dirname, '../components')
  for (const entry of fs.readdirSync(compRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const dir = path.join(compRoot, entry.name)
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.vue')) continue
      const src = fs.readFileSync(path.join(dir, file), 'utf8')
      assert.ok(
        !/from\s+['"]\.\.\/\.\.\/(?:utils|types|composables)\b/.test(src),
        `${entry.name}/${file} must import precompiled ../../../dist/* instead of uncompiled ../../src/*.ts`,
      )
    }
  }
})
