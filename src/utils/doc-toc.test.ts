import test from 'node:test'
import assert from 'node:assert/strict'
import { decodeHashId, resolveActiveTocId } from './doc-toc'

test('decodeHashId decodes valid UTF-8 hashes and safely falls back on malformed percent-encoding', () => {
  assert.equal(decodeHashId('#%E4%BB%A3%E7%A0%81%E6%BC%94%E7%A4%BA'), '代码演示')
  assert.equal(decodeHashId('#props'), 'props')
  assert.equal(decodeHashId('#100%'), '100%')
  assert.equal(decodeHashId('#%E0%A4%A'), '%E0%A4%A')
  assert.equal(decodeHashId(''), '')
})

test('resolveActiveTocId picks first heading at top, latest passed heading mid-page, and last heading at bottom', () => {
  const baseHeadings = [
    { id: 'intro', top: 180 },
    { id: 'demos', top: 420 },
    { id: 'props', top: 960 },
    { id: 'tokens', top: 1480 },
  ]

  assert.equal(
    resolveActiveTocId(baseHeadings, {
      scrollY: 0,
      viewportHeight: 900,
      docHeight: 2400,
      threshold: 108,
    }),
    'intro',
  )

  const midHeadings = [
    { id: 'intro', top: -520 },
    { id: 'demos', top: -280 },
    { id: 'props', top: 96 },
    { id: 'tokens', top: 616 },
  ]
  assert.equal(
    resolveActiveTocId(midHeadings, {
      scrollY: 700,
      viewportHeight: 900,
      docHeight: 2400,
      threshold: 108,
    }),
    'props',
  )

  assert.equal(
    resolveActiveTocId(midHeadings, {
      scrollY: 1500,
      viewportHeight: 900,
      docHeight: 2400,
      threshold: 108,
    }),
    'tokens',
  )

  assert.equal(
    resolveActiveTocId([], {
      scrollY: 0,
      viewportHeight: 900,
      docHeight: 900,
      threshold: 108,
    }),
    '',
  )
})
