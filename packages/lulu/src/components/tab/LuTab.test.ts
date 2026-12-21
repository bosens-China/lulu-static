import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'

test('LuTab, LuSegmented, and LuDrop delegate item events without baking option literals or runtime array reads', () => {
  const tabSfc = fs.readFileSync(path.resolve(import.meta.dirname, 'LuTab.vue'), 'utf8')
  const segSfc = fs.readFileSync(path.resolve(import.meta.dirname, '../segmented/LuSegmented.vue'), 'utf8')
  const dropSfc = fs.readFileSync(path.resolve(import.meta.dirname, '../drop/LuDrop.vue'), 'utf8')

  assert.ok(tabSfc.includes('@click="handleTabListClick"'))
  assert.ok(tabSfc.includes(':data-tab-key="item.key"'))
  assert.ok(!tabSfc.includes('@click="selectByIndex'))

  assert.ok(segSfc.includes('@change="handleGroupChange"'))
  assert.ok(!segSfc.includes('@change="selectOption'))

  assert.ok(dropSfc.includes('@click="onPanelClick"'))
  assert.ok(dropSfc.includes(':data-value="item.value"'))
  assert.ok(!dropSfc.includes('@click="handleSelect('))
})
