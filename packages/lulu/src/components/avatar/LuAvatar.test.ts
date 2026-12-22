import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  formatBadgeCount,
  getAvatarFontSize,
  getAvatarInitials,
  getAvatarMaxChars,
} from '../../utils/display'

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


test('compact avatars (xs = 24px) show a single glyph so CJK/ASCII initials never wrap', () => {
  assert.equal(getAvatarMaxChars(24), 1)
  assert.equal(getAvatarMaxChars(26), 1)
  assert.equal(getAvatarMaxChars(30), 2)
  assert.equal(getAvatarMaxChars(38), 2)
  assert.equal(getAvatarInitials('林清岚', getAvatarMaxChars(24)), '岚')
  assert.equal(getAvatarInitials('张三', 1), '三')
  assert.equal(getAvatarInitials('Alice Chen', getAvatarMaxChars(24)), 'A')
  assert.equal(getAvatarInitials('lulu', 1), 'L')
  assert.equal(getAvatarInitials('🚀🎉', 1), '🚀')
  // default and sm/md/lg/xl keep two characters
  assert.equal(getAvatarInitials('林清岚', getAvatarMaxChars(30)), '清岚')
  assert.equal(getAvatarInitials('Alice Chen', getAvatarMaxChars(38)), 'AC')
})

test('avatar font scaling keeps compact glyphs crisp and two-char initials inside the circle', () => {
  assert.equal(getAvatarFontSize(24), 12)
  assert.equal(getAvatarFontSize(30), 11)
  assert.equal(getAvatarFontSize(38), 14)
  assert.equal(getAvatarFontSize(46), 17)
  assert.equal(getAvatarFontSize(58), 21)
  // 2 CJK glyphs at sm (30px, inner 28px) must fit without wrapping
  assert.ok(getAvatarFontSize(30) * 2 <= 28)
})

test('LuAvatar initials are nowrap and tighten letter-spacing on compact sizes', () => {
  const sfc = readFileSync(new URL('./LuAvatar.vue', import.meta.url), 'utf8')
  assert.match(sfc, /\.lu-avatar-initials \{[^}]*white-space: nowrap/)
  assert.match(sfc, /\.lu-avatar-initials--compact \{[^}]*letter-spacing: 0/)
})
