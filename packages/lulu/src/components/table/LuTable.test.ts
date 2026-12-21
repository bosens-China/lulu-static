import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import { filterAndSortRows, paginateRows } from '../../utils/table'

test('LuTable pagination and sorting helpers slice and sort deterministically', () => {
  const rows = [
    { name: 'LuTable', size: 18 },
    { name: 'LuButton', size: 0 },
    { name: 'LuForm', size: 20 },
    { name: 'LuCard', size: 0 },
    { name: 'LuDrawer', size: 17 },
  ]
  const sorted = filterAndSortRows(rows, { sortKey: 'name', sortOrder: 'asc' })
  assert.equal(sorted[0].name, 'LuButton')

  const page2 = paginateRows(sorted, 2, 2)
  assert.equal(page2.page, 2)
  assert.equal(page2.totalPages, 3)
  assert.equal(page2.items.length, 2)
  assert.equal(page2.items[0].name, 'LuDrawer')
})

test('LuTable derives runtime pagination row count from pagedTbody DOM instead of serializing rows prop', () => {
  const sfc = fs.readFileSync(path.resolve(import.meta.dirname, 'LuTable.vue'), 'utf8')
  assert.ok(sfc.includes('pagedTbodyEl.value?.rows.length ?? 0'))
  assert.ok(!/:\s*rows\.length\b/.test(sfc.match(/const resolvedTotal = [^\n]+/)?.[0] ?? ''))
})
