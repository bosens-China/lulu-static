import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveCommandHref } from '../../packages/lulu/src/utils/command'
import { buildSiteCommandIndex, generateSiteCommandIndexJson } from './search-index'

test('buildSiteCommandIndex produces 60 entries whose relative hrefs resolve cleanly from root and nested routes', () => {
  const items = buildSiteCommandIndex()
  assert.equal(items.length, 8 + 1 + 51)
  assert.equal(items[0].id, 'guide-getting-started')
  assert.equal(items[0].href, './guide/index.html')

  const overview = items.find((item) => item.id === 'overview-all')
  assert.ok(overview)
  assert.equal(overview.href, './components/index.html')

  const button = items.find((item) => item.id === 'lu-button')
  assert.ok(button)
  assert.equal(button.href, './components/lu-button.html')

  for (const item of items) {
    assert.ok(item.href && item.href.startsWith('./'), `expected site-relative ./ href, got ${item.href}`)
    const fromRoot = resolveCommandHref(item.href, './')
    const fromNested = resolveCommandHref(item.href, '../')
    const fromSubpath = resolveCommandHref(item.href, '/lulu-static/')
    assert.ok(fromRoot.startsWith('./'), `root resolution failed for ${item.href}: ${fromRoot}`)
    assert.ok(fromNested.startsWith('../'), `nested resolution failed for ${item.href}: ${fromNested}`)
    assert.ok(fromSubpath.startsWith('/lulu-static/'), `subpath resolution failed for ${item.href}: ${fromSubpath}`)
  }

  const parsed = JSON.parse(generateSiteCommandIndexJson()) as unknown[]
  assert.equal(parsed.length, 60)
})
