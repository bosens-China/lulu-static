import test from 'node:test'
import assert from 'node:assert/strict'
import { formatBadgeCount, getAvatarInitials } from '../../utils/display'

test('getAvatarInitials extracts CJK tail characters, Latin initials, and surrogate-pair glyphs safely', () => {
  assert.equal(getAvatarInitials('林清岚'), '清岚')
  assert.equal(getAvatarInitials('张三'), '张三')
  assert.equal(getAvatarInitials('Alice Chen'), 'AC')
  assert.equal(getAvatarInitials('dev_ops'), 'DO')
  assert.equal(getAvatarInitials('lulu'), 'LU')
  assert.equal(getAvatarInitials('   '), '')
  // Surrogate-pair emojis & CJK Extension B characters must never split into lone surrogates
  assert.equal(getAvatarInitials('🚀🎉🔥'), '🚀🎉')
  assert.equal(getAvatarInitials('🚀 Rocket'), '🚀R')
  assert.equal(getAvatarInitials('A🚀'), 'A🚀')
  assert.equal(getAvatarInitials('𠀀𠀁𠀂'), '𠀁𠀂')
})

test('formatBadgeCount clamps values above max, handles fractional/negative numbers, and respects showZero', () => {
  assert.equal(formatBadgeCount(5), '5')
  assert.equal(formatBadgeCount(99, 99), '99')
  assert.equal(formatBadgeCount(128, 99), '99+')
  assert.equal(formatBadgeCount(0, 99, false), '')
  assert.equal(formatBadgeCount(0, 99, true), '0')
  assert.equal(formatBadgeCount(0.4, 99, false), '')
  assert.equal(formatBadgeCount(0.4, 99, true), '0')
  assert.equal(formatBadgeCount(-3, 99, false), '')
  assert.equal(formatBadgeCount(-3, 99, true), '0')
  assert.equal(formatBadgeCount(Number.POSITIVE_INFINITY), '')
  assert.equal(formatBadgeCount(undefined), '')
})
