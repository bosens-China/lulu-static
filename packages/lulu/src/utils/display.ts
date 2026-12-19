export function getAvatarInitials(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) {
    return ''
  }
  const hasCjk = /\p{Script=Han}/u.test(trimmed)
  if (hasCjk) {
    const chars = Array.from(trimmed.replace(/\s+/g, ''))
    return chars.length <= 2 ? chars.join('') : chars.slice(-2).join('')
  }
  const words = trimmed.split(/[\s._-]+/).filter(Boolean)
  if (words.length >= 2) {
    const first = Array.from(words[0])[0] ?? ''
    const second = Array.from(words[1])[0] ?? ''
    return `${first}${second}`.toUpperCase()
  }
  return Array.from(trimmed).slice(0, 2).join('').toUpperCase()
}

export function formatBadgeCount(
  count: number | undefined,
  max = 99,
  showZero = false,
): string {
  if (count === undefined || !Number.isFinite(count)) {
    return ''
  }
  const n = Math.floor(count)
  if (n <= 0) {
    return showZero ? '0' : ''
  }
  if (n > max) {
    return `${max}+`
  }
  return String(n)
}
