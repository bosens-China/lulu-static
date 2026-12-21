import test from 'node:test'
import assert from 'node:assert/strict'
import { copyText } from './clipboard'

function restoreDescriptor(
  target: object,
  key: string,
  desc: PropertyDescriptor | undefined,
): void {
  if (desc) {
    Object.defineProperty(target, key, desc)
  } else {
    delete (target as Record<string, unknown>)[key]
  }
}

test('copyText returns false for empty string without touching browser APIs', async () => {
  assert.equal(await copyText(''), false)
})

test('copyText uses navigator.clipboard.writeText when available', async () => {
  const prevNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  let written = ''
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      clipboard: {
        writeText: async (text: string) => {
          written = text
        },
      },
    },
  })

  try {
    const ok = await copyText('hello lulu')
    assert.equal(ok, true)
    assert.equal(written, 'hello lulu')
  } finally {
    restoreDescriptor(globalThis, 'navigator', prevNav)
  }
})

test('copyText falls back to hidden textarea + execCommand when Clipboard API fails', async () => {
  const prevNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document')
  const prevHTMLElement = Object.getOwnPropertyDescriptor(globalThis, 'HTMLElement')

  class MockHTMLElement {}
  let copiedValue = ''
  let removed = false
  let focusedRestored = false

  const activeEl = new MockHTMLElement() as MockHTMLElement & { focus: () => void }
  activeEl.focus = () => {
    focusedRestored = true
  }

  const fakeArea = {
    value: '',
    style: {} as Record<string, string>,
    setAttribute() {},
    focus() {},
    select() {
      copiedValue = this.value
    },
    setSelectionRange() {},
  }

  Object.defineProperty(globalThis, 'HTMLElement', {
    configurable: true,
    value: MockHTMLElement,
  })
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      clipboard: {
        writeText: async () => {
          throw new Error('denied')
        },
      },
    },
  })
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      activeElement: activeEl,
      body: {
        appendChild() {},
        removeChild() {
          removed = true
        },
      },
      createElement(tag: string) {
        assert.equal(tag, 'textarea')
        return fakeArea
      },
      execCommand(cmd: string) {
        return cmd === 'copy'
      },
    },
  })

  try {
    const ok = await copyText('fallback text')
    assert.equal(ok, true)
    assert.equal(copiedValue, 'fallback text')
    assert.equal(removed, true)
    assert.equal(focusedRestored, true)
  } finally {
    restoreDescriptor(globalThis, 'navigator', prevNav)
    restoreDescriptor(globalThis, 'document', prevDoc)
    restoreDescriptor(globalThis, 'HTMLElement', prevHTMLElement)
  }
})

test('copyText returns false cleanly when both Clipboard API and execCommand fail', async () => {
  const prevNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document')

  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      clipboard: {
        writeText: async () => {
          throw new Error('nope')
        },
      },
    },
  })
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      activeElement: null,
      body: {
        appendChild() {},
        removeChild() {},
      },
      createElement() {
        return {
          value: '',
          style: {},
          setAttribute() {},
          focus() {},
          select() {},
          setSelectionRange() {},
        }
      },
      execCommand() {
        throw new Error('execCommand blocked')
      },
    },
  })

  try {
    assert.equal(await copyText('will fail'), false)
  } finally {
    restoreDescriptor(globalThis, 'navigator', prevNav)
    restoreDescriptor(globalThis, 'document', prevDoc)
  }
})
