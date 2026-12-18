export function getAvatarInitials(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) {
    return ''
  }
  const hasCjk = /[\u4e00-\u9fff]/.test(trimmed)
  if (hasCjk) {
    const clean = trimmed.replace(/\s+/g, '')
    return clean.length <= 2 ? clean : clean.slice(-2)
  }
  const words = trimmed.split(/[\s._-]+/).filter(Boolean)
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase()
  }
  return trimmed.slice(0, 2).toUpperCase()
}

export function formatBadgeCount(
  count: number | undefined,
  max = 99,
  showZero = false,
): string {
  if (count === undefined || Number.isNaN(count)) {
    return ''
  }
  if (count <= 0 && !showZero) {
    return ''
  }
  if (count > max) {
    return `${max}+`
  }
  return String(Math.floor(count))
}
