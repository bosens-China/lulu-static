import type { Highlighter } from 'shiki'

type ApiTableKind = 'props' | 'events' | 'slots' | 'tokens'
type BadgeKind = 'prop' | 'event' | 'slot' | 'token'

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderApiNameBadges(rawCode: string, defaultKind?: BadgeKind): string {
  const tokens = rawCode
    .split(/\s+\/\s+/)
    .map((part) => part.trim())
    .filter(Boolean)

  if (tokens.length === 0 || (tokens.length === 1 && tokens[0] === '—')) {
    return '<span class="api-empty">—</span>'
  }

  return `<span class="api-badge-list">${tokens
    .map((token) => {
      const kind: BadgeKind =
        defaultKind === 'token' || token.startsWith('--')
          ? 'token'
          : token.startsWith('@') || defaultKind === 'event'
            ? 'event'
            : token.startsWith('#') || defaultKind === 'slot'
              ? 'slot'
              : 'prop'
      return `<code class="api-badge api-badge--${kind}">${escapeHtml(token)}</code>`
    })
    .join('')}</span>`
}

function renderApiTypeCode(rawCode: string, highlighter: Highlighter): string {
  const trimmed = rawCode.trim()
  if (!trimmed || trimmed === '—') {
    return '<span class="api-empty">—</span>'
  }
  if (/^(Slot|Event|Native Event)$/i.test(trimmed)) {
    return `<code class="api-type-kind">${escapeHtml(trimmed)}</code>`
  }
  if (/[\u4e00-\u9fff]/.test(trimmed) && !/[|<>[\]{}()=>]/.test(trimmed)) {
    return `<code class="api-type-plain">${escapeHtml(trimmed)}</code>`
  }
  const probe = `type _T =\n${trimmed}`
  const html = highlighter.codeToHtml(probe, {
    lang: 'ts',
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
    defaultColor: false,
  })
  const codeMatch = html.match(/<code>([\s\S]*?)<\/code>/)
  const typeLine = codeMatch?.[1].split('\n')[1]
  if (!typeLine) {
    return `<code class="api-type">${escapeHtml(trimmed)}</code>`
  }
  const inner = typeLine.replace(/^<span class="line">/, '').replace(/<\/span>$/, '')
  return `<code class="api-type shiki-inline">${inner.trim()}</code>`
}

function renderApiDefaultCode(rawCode: string): string {
  const trimmed = rawCode.trim()
  if (!trimmed || trimmed === '—') {
    return '<span class="api-empty">—</span>'
  }
  return `<code class="api-default">${escapeHtml(trimmed)}</code>`
}

function detectApiTableKind(
  tableInnerHtml: string,
): { kind: ApiTableKind; hasParamsCol: boolean; headers: readonly string[] } | null {
  const headMatch = tableInnerHtml.match(/<thead>([\s\S]*?)<\/thead>/)
  if (!headMatch) {
    return null
  }
  const headers = [...headMatch[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].trim())
  const first = headers[0] ?? ''
  if (first === '名称' || first === '属性名' || first === '属性') {
    return { kind: 'props', hasParamsCol: headers[1] === '类型', headers }
  }
  if (first === '事件名') {
    return { kind: 'events', hasParamsCol: headers[1] === '参数' || headers[1] === '类型', headers }
  }
  if (first === '插槽名') {
    return { kind: 'slots', hasParamsCol: headers[1] === '参数', headers }
  }
  if (first === 'Token') {
    return { kind: 'tokens', hasParamsCol: false, headers }
  }
  return null
}

function resolveApiColRole(
  kind: ApiTableKind,
  colIdx: number,
  hasParamsCol: boolean,
): 'name' | 'type' | 'default' | 'desc' {
  if (colIdx === 0) {
    return 'name'
  }
  if (kind === 'props') {
    if (colIdx === 1) {
      return 'type'
    }
    if (colIdx === 2) {
      return 'default'
    }
    return 'desc'
  }
  if (kind === 'events' || kind === 'slots') {
    if (colIdx === 1 && hasParamsCol) {
      return 'type'
    }
    return 'desc'
  }
  if (colIdx === 1) {
    return 'default'
  }
  return 'desc'
}

export function highlightApiTables(html: string, highlighter: Highlighter): string {
  return html.replace(
    /<table class="md-table">([\s\S]*?)<\/table>/g,
    (tableMatch, inner: string) => {
      const detected = detectApiTableKind(inner)
      if (!detected) {
        return tableMatch
      }
      const { kind, hasParamsCol, headers } = detected
      const enhanced = inner.replace(
        /<tbody>([\s\S]*?)<\/tbody>/,
        (_bodyMatch, bodyHtml: string) => {
          const nextBody = bodyHtml.replace(
            /<tr>([\s\S]*?)<\/tr>/g,
            (_rowMatch, rowHtml: string) => {
              let colIdx = 0
              const nextRow = rowHtml.replace(
                /<td([^>]*)>([\s\S]*?)<\/td>/g,
                (_cellMatch, attrs: string, cellContent: string) => {
                  const currentCol = colIdx
                  colIdx += 1
                  const role = resolveApiColRole(kind, currentCol, hasParamsCol)
                  const labelAttr = headers[currentCol]
                    ? ` data-label="${escapeHtml(headers[currentCol])}"`
                    : ''
                  const cellAttrs = `${attrs} data-api-col="${role}"${labelAttr}`
                  const trimmedContent = cellContent.trim()
                  if (trimmedContent === '—') {
                    return `<td${cellAttrs}><span class="api-empty">—</span></td>`
                  }
                  const codeOnly = trimmedContent.match(/^<code>([\s\S]*?)<\/code>$/)
                  if (!codeOnly) {
                    return `<td${cellAttrs}>${cellContent}</td>`
                  }
                  const raw = decodeHtmlEntities(codeOnly[1])
                  if (currentCol === 0) {
                    const defaultBadge: BadgeKind | undefined =
                      kind === 'events'
                        ? 'event'
                        : kind === 'slots'
                          ? 'slot'
                          : kind === 'tokens'
                            ? 'token'
                            : undefined
                    return `<td${cellAttrs}>${renderApiNameBadges(raw, defaultBadge)}</td>`
                  }
                  if (role === 'type') {
                    return `<td${cellAttrs}>${renderApiTypeCode(raw, highlighter)}</td>`
                  }
                  if (role === 'default') {
                    return `<td${cellAttrs}>${renderApiDefaultCode(raw)}</td>`
                  }
                  return `<td${cellAttrs}>${cellContent}</td>`
                },
              )
              return `<tr>${nextRow}</tr>`
            },
          )
          return `<tbody>${nextBody}</tbody>`
        },
      )
      return `<table class="md-table md-table--api md-table--${kind}">${enhanced}</table>`
    },
  )
}
