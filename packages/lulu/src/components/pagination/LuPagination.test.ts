import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPaginationModel, clampPage } from '../../utils/pagination'

test('LuPagination clamps pages and builds ellipsis ranges', () => {
  assert.equal(clampPage(0, 13), 1)
  assert.equal(clampPage(99, 13), 13)

  const mid = buildPaginationModel(7, 13)
  assert.equal(mid.currentPage, 7)
  assert.ok(mid.items.some((item) => item.type === 'ellipsis'))
  assert.equal(mid.hasPrev, true)
  assert.equal(mid.hasNext, true)
})
