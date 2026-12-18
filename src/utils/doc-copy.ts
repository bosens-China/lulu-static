/**
 * Lightweight browser clipboard & Markdown code block copy delegation.
 */
export async function copyTextToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
  }
}

export async function handleMdCodeCopyClick(event: Event): Promise<void> {
  const target = event.target as HTMLElement | null
  const btn = target?.closest<HTMLButtonElement>('button[data-md-copy]')
  if (!btn) {
    return
  }
  const wrap = btn.closest('.md-code-wrap')
  const codeText = wrap?.querySelector('pre code')?.textContent ?? ''
  if (!codeText) {
    return
  }
  await copyTextToClipboard(codeText)
  const label = btn.querySelector('.md-code-copy-label')
  btn.dataset.copied = 'true'
  if (label) {
    label.textContent = '✓ 已复制'
  }
  const prevTimer = Number(btn.dataset.timerId || 0)
  if (prevTimer) {
    window.clearTimeout(prevTimer)
  }
  const nextTimer = window.setTimeout(() => {
    delete btn.dataset.copied
    if (label) {
      label.textContent = '复制'
    }
    delete btn.dataset.timerId
  }, 1500)
  btn.dataset.timerId = String(nextTimer)
}
