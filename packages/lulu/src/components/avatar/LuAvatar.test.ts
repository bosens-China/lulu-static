import test from 'node:test'
import assert from 'node:assert/strict'
import { formatBadgeCount, getAvatarInitials } from '../../utils/display'

test('getAvatarInitials extracts CJK tail characters and Latin word initials', () => {
  assert.equal(getAvatarInitials('林清岚'), '清岚')
  assert.equal(getAvatarInitials('张三'), '张三')
  assert.equal(getAvatarInitials('Alice Chen'), 'AC')
  assert.equal(getAvatarInitials('dev_ops'), 'DO')
  assert.equal(getAvatarInitials('lulu'), 'LU')
  assert.equal(getAvatarInitials('   '), '')
})

test('formatBadgeCount clamps values above max and respects showZero', () => {
  assert.equal(formatBadgeCount(5), '5')
  assert.equal(formatBadgeCount(99, 99), '99')
  assert.equal(formatBadgeCount(128, 99), '99+')
  assert.equal(formatBadgeCount(0, 99, false), '')
  assert.equal(formatBadgeCount(0, 99, true), '0')
  assert.equal(formatBadgeCount(undefined), '')
})
