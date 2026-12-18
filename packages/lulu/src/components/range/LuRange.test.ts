import test from 'node:test'
import assert from 'node:assert/strict'
import { clampRangeValue, computeRangePercent } from '../../utils/range'

test('LuRange helpers clamp bounds, snap step, and compute percentage', () => {
  assert.equal(clampRangeValue(65, 0, 100, 2), 66)
  assert.equal(clampRangeValue(-10, 0, 100, 5), 0)
  assert.equal(clampRangeValue(150, 0, 100, 5), 100)
  assert.equal(computeRangePercent(50, 0, 100), 50)
})
