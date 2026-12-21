import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'

test('LuDemoBlock reads active rendered DOM code text instead of serializing code prop into runtime handlers', () => {
  const sfc = fs.readFileSync(path.resolve(import.meta.dirname, 'LuDemoBlock.vue'), 'utf8')
  assert.ok(sfc.includes("useTemplateRef<HTMLDivElement>('demoCodeBox')"))
  assert.ok(sfc.includes("querySelectorAll<HTMLElement>('pre code, code')"))
  const handleCopyMatch = sfc.match(/async function handleCopy\(\)\s*\{[\s\S]*?\n\}/)
  assert.ok(handleCopyMatch, 'should define handleCopy()')
  assert.ok(!/\bcopyText\(\s*code\s*\)/.test(handleCopyMatch[0]))
})
