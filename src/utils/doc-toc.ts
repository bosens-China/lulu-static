export interface TocHeadingPosition {
  id: string
  top: number
}

export interface TocResolveContext {
  scrollY: number
  viewportHeight: number
  docHeight: number
  threshold: number
}

/**
 * Pure helper to determine which TOC heading id should be active for the current scroll state.
 * `top` is each heading's `getBoundingClientRect().top` relative to the viewport.
 */
export function resolveActiveTocId(
  headings: readonly TocHeadingPosition[],
  ctx: TocResolveContext,
): string {
  if (headings.length === 0) {
    return ''
  }

  const nearBottom =
    ctx.scrollY > 0 && ctx.scrollY + ctx.viewportHeight >= ctx.docHeight - 4
  if (nearBottom) {
    return headings[headings.length - 1].id
  }

  let activeId = headings[0].id
  for (const heading of headings) {
    if (heading.top <= ctx.threshold) {
      activeId = heading.id
    } else {
      break
    }
  }
  return activeId
}

const BOUND_ATTR = 'data-toc-spy-bound'

export function decodeHashId(hash: string): string {
  const raw = hash.replace(/^#/, '')
  if (!raw) {
    return ''
  }
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

/**
 * Attach lightweight passive scroll-spy and anchor click highlighting to a DocToc container.
 */
export function bindDocTocScrollSpy(root: HTMLElement): () => void {
  if (typeof window === 'undefined' || root.getAttribute(BOUND_ATTR) === 'true') {
    return () => {}
  }

  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[data-toc-id]'))
  if (links.length === 0) {
    return () => {}
  }

  root.setAttribute(BOUND_ATTR, 'true')
  const scrollBox = root.querySelector<HTMLElement>('.doc-toc-inner')
  const linkById = new Map<string, HTMLAnchorElement>()
  for (const link of links) {
    const id = link.dataset.tocId
    if (id) {
      linkById.set(id, link)
    }
  }

  let currentId = ''
  let rafId = 0
  let clickLockUntil = 0

  function setActive(id: string) {
    if (!id || id === currentId) {
      return
    }
    currentId = id
    for (const link of links) {
      const isMatch = link.dataset.tocId === id
      link.classList.toggle('doc-toc-link--active', isMatch)
      if (isMatch) {
        link.setAttribute('aria-current', 'location')
      } else {
        link.removeAttribute('aria-current')
      }
    }

    const activeLink = linkById.get(id)
    if (activeLink && scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight) {
      const boxRect = scrollBox.getBoundingClientRect()
      const linkRect = activeLink.getBoundingClientRect()
      const pad = 8
      if (linkRect.top < boxRect.top + pad) {
        scrollBox.scrollTop += linkRect.top - (boxRect.top + pad)
      } else if (linkRect.bottom > boxRect.bottom - pad) {
        scrollBox.scrollTop += linkRect.bottom - (boxRect.bottom - pad)
      }
    }
  }

  function readThreshold(): number {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue('--site-header-height')
      .trim()
    const headerHeight = Number.parseFloat(raw)
    return (Number.isFinite(headerHeight) ? headerHeight : 60) + 48
  }

  function syncFromScroll() {
    rafId = 0
    if (!root.isConnected) {
      cleanup()
      return
    }
    if (Date.now() < clickLockUntil) {
      return
    }
    const positions: TocHeadingPosition[] = []
    for (const link of links) {
      const id = link.dataset.tocId
      if (!id) {
        continue
      }
      const target = document.getElementById(id)
      if (target) {
        positions.push({ id, top: target.getBoundingClientRect().top })
      }
    }
    const nextId = resolveActiveTocId(positions, {
      scrollY: window.scrollY,
      viewportHeight: window.innerHeight,
      docHeight: document.documentElement.scrollHeight,
      threshold: readThreshold(),
    })
    if (nextId) {
      setActive(nextId)
    }
  }

  function scheduleSync() {
    if (rafId) {
      return
    }
    rafId = window.requestAnimationFrame(syncFromScroll)
  }

  function syncFromHash() {
    const hashId = decodeHashId(window.location.hash)
    if (hashId && linkById.has(hashId)) {
      clickLockUntil = Date.now() + 200
      setActive(hashId)
    } else {
      scheduleSync()
    }
  }

  function onTocClick(event: Event) {
    const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[data-toc-id]')
    const id = link?.dataset.tocId
    if (id && linkById.has(id)) {
      clickLockUntil = Date.now() + 200
      setActive(id)
    }
  }

  function cleanup() {
    window.removeEventListener('scroll', scheduleSync)
    window.removeEventListener('resize', scheduleSync)
    window.removeEventListener('hashchange', syncFromHash)
    root.removeEventListener('click', onTocClick)
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    root.removeAttribute(BOUND_ATTR)
  }

  window.addEventListener('scroll', scheduleSync, { passive: true })
  window.addEventListener('resize', scheduleSync, { passive: true })
  window.addEventListener('hashchange', syncFromHash)
  root.addEventListener('click', onTocClick)

  const initialHash = decodeHashId(window.location.hash)
  if (initialHash && linkById.has(initialHash)) {
    setActive(initialHash)
  } else {
    syncFromScroll()
  }

  return cleanup
}
