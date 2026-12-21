import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildSiderPersistHtml,
  buildSiderPersistScript,
  deriveSiderViewTransitionIdent,
  escapeInlineScriptString,
  sanitizeViewTransitionIdent,
} from './layout'

test('LuLayout helpers sanitize view-transition idents and return empty output when disabled', () => {
  assert.equal(sanitizeViewTransitionIdent(''), '')
  assert.equal(sanitizeViewTransitionIdent('   '), '')
  assert.equal(sanitizeViewTransitionIdent('none'), '')
  assert.equal(sanitizeViewTransitionIdent('AUTO'), '')
  assert.equal(sanitizeViewTransitionIdent('lulu-site-header'), 'lulu-site-header')
  assert.equal(sanitizeViewTransitionIdent('Docs / Main Header!'), 'docs-main-header')
  assert.equal(sanitizeViewTransitionIdent('123-nav'), 'lu-vt-123-nav')
  assert.equal(sanitizeViewTransitionIdent('--bad'), 'bad')

  assert.equal(deriveSiderViewTransitionIdent(''), '')
  assert.equal(deriveSiderViewTransitionIdent('lulu-components'), 'lu-sider-lulu-components')
  assert.equal(deriveSiderViewTransitionIdent('lu-sider-guide'), 'lu-sider-guide')

  assert.equal(buildSiderPersistScript(''), '')
  assert.equal(buildSiderPersistHtml(''), '')
  assert.equal(buildSiderPersistHtml('  '), '')
})

test('LuLayout inline script escapes </script> payloads and contains zero raw < inside script body', () => {
  const payload = '</script><img src=x onerror=alert(1)>'
  const escaped = escapeInlineScriptString(payload)
  assert.ok(!escaped.includes('<'), 'escaped string literal must not contain <')
  assert.ok(escaped.includes('\\u003c/script\\u003e'))

  const scriptBody = buildSiderPersistScript(payload)
  assert.ok(!scriptBody.includes('<'), 'script body itself must contain zero < characters')

  const html = buildSiderPersistHtml(payload)
  assert.equal((html.match(/<\/script>/gi) || []).length, 1)
})

test('LuLayout pre-paint script restores sessionStorage scrollTop, centers offscreen active item, and saves scroll', () => {
  const store = new Map<string, string>()
  const sessionStorage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => { store.set(k, v) },
  }

  function createDomFixture(activeBaseTop: number) {
    const scrollListeners: Array<() => void> = []
    const clickListeners: Array<() => void> = []
    let scrollTop = 0
    let scrollIntoViewCalled = false

    const activeLink = {
      scrollIntoView: () => { scrollIntoViewCalled = true },
      getBoundingClientRect: () => {
        const top = activeBaseTop - scrollTop
        return { top, bottom: top + 32, height: 32 }
      },
    }
    const scroller = {
      clientHeight: 780,
      get scrollTop() { return scrollTop },
      set scrollTop(v: number) { scrollTop = v },
      getBoundingClientRect: () => ({ top: 120, bottom: 900, height: 780 }),
      querySelector: () => activeLink,
      addEventListener: (ev: string, fn: () => void) => {
        if (ev === 'scroll') scrollListeners.push(fn)
      },
    }
    const aside = {
      querySelector: (sel: string) => (sel === '.lu-scrollbar' ? scroller : null),
      addEventListener: (ev: string, fn: () => void) => {
        if (ev === 'click') clickListeners.push(fn)
      },
    }
    const doc = {
      currentScript: { parentElement: { previousElementSibling: aside } },
    }
    return {
      doc,
      scroller,
      getScrollIntoViewCalled: () => scrollIntoViewCalled,
      fireScroll: () => scrollListeners.forEach((fn) => fn()),
      fireClick: () => clickListeners.forEach((fn) => fn()),
    }
  }

  const run = new Function('document', 'sessionStorage', buildSiderPersistScript('lulu-components'))

  // 1. Fresh visit with no sessionStorage and offscreen active LuDemoBlock (baseTop = 1240)
  const fresh = createDomFixture(1240)
  run(fresh.doc, sessionStorage)
  assert.equal(fresh.scroller.scrollTop, 746)
  assert.equal(fresh.getScrollIntoViewCalled(), false)

  // 2. Scroll to 620 and click link -> persists "620"
  fresh.scroller.scrollTop = 620
  fresh.fireClick()
  assert.equal(store.get('lu-sider:lulu-components'), '620')

  // 3. Next page load where active item (baseTop = 1040 -> visible at 1040 - 620 = 420 inside [144, 876]) keeps exact 620
  const next = createDomFixture(1040)
  run(next.doc, sessionStorage)
  assert.equal(next.scroller.scrollTop, 620)
})
