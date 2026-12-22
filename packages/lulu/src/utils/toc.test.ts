import test from 'node:test'
import assert from 'node:assert/strict'
import {
  decodeTocHashId,
  normalizeTocItems,
  resolveActiveTocId,
  resolveScrollContainerDelta,
} from './toc'

test('decodeTocHashId decodes UTF-8 hashes and preserves malformed encoding', () => {
  assert.equal(decodeTocHashId('#%E6%9C%AC%E9%A1%B5%E7%9B%AE%E5%BD%95'), '本页目录')
  assert.equal(decodeTocHashId('#api-props'), 'api-props')
  assert.equal(decodeTocHashId('#100%'), '100%')
  assert.equal(decodeTocHashId('#%E0%A4%A'), '%E0%A4%A')
  assert.equal(decodeTocHashId(''), '')
})

test('resolveActiveTocId handles top, mid-page, bottom, and empty headings', () => {
  const headings = [
    { id: 'overview', top: 180 },
    { id: 'usage', top: 420 },
    { id: 'props', top: 960 },
    { id: 'tokens', top: 1480 },
  ]

  assert.equal(
    resolveActiveTocId(headings, {
      scrollY: 0,
      viewportHeight: 900,
      docHeight: 2400,
      threshold: 100,
    }),
    'overview',
  )

  const midHeadings = [
    { id: 'overview', top: -520 },
    { id: 'usage', top: -240 },
    { id: 'props', top: 92 },
    { id: 'tokens', top: 520 },
  ]

  assert.equal(
    resolveActiveTocId(midHeadings, {
      scrollY: 700,
      viewportHeight: 900,
      docHeight: 2400,
      threshold: 100,
    }),
    'props',
  )

  assert.equal(
    resolveActiveTocId(midHeadings, {
      scrollY: 1500,
      viewportHeight: 900,
      docHeight: 2400,
      threshold: 100,
    }),
    'tokens',
  )

  assert.equal(
    resolveActiveTocId([], {
      scrollY: 0,
      viewportHeight: 900,
      docHeight: 900,
      threshold: 100,
    }),
    '',
  )
})

test('resolveScrollContainerDelta computes minimal scroll adjustment', () => {
  // Already visible inside safe band
  assert.equal(resolveScrollContainerDelta(100, 400, 160, 190, 20), 0)
  // Above safe band -> negative delta
  assert.equal(resolveScrollContainerDelta(100, 400, 90, 120, 20), -30)
  // Below safe band -> positive delta
  assert.equal(resolveScrollContainerDelta(100, 400, 370, 410, 20), 30)
  // Clamps excessive padding to 25% of container height
  assert.equal(resolveScrollContainerDelta(0, 100, 20, 40, 60), -5)
})

test('normalizeTocItems accepts both LuTocItem and upstream PageHeading shapes', () => {
  const fromClassic = normalizeTocItems([
    { id: 'intro', title: '简介' },
    { id: 'usage', title: '用法', level: 3 },
  ])
  assert.deepEqual(fromClassic, [
    { id: 'intro', title: '简介', level: 2 },
    { id: 'usage', title: '用法', level: 3 },
  ])

  const fromPageHeadings = normalizeTocItems([
    { id: 'page-title', text: '页面主标题', depth: 1 },
    { id: 'install', text: '安装', depth: 2 },
    { id: 'configure', text: '配置细节', depth: 3 },
    { id: 'deep-note', text: '四级标题', depth: 4 },
    { id: '', text: '空 ID 跳过', depth: 2 },
  ])
  assert.deepEqual(fromPageHeadings, [
    { id: 'install', title: '安装', level: 2 },
    { id: 'configure', title: '配置细节', level: 3 },
  ])

  const customDepth = normalizeTocItems(
    [
      { id: 'h2', text: '二级', depth: 2 },
      { id: 'h4', text: '四级', depth: 4 },
    ],
    { minDepth: 2, maxDepth: 4 },
  )
  assert.deepEqual(customDepth, [
    { id: 'h2', title: '二级', level: 2 },
    { id: 'h4', title: '四级', level: 3 },
  ])
})
