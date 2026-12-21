import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'

test('LuCodeBlock reads rendered DOM code text instead of serializing code prop into runtime handlers', () => {
  const sfcPath = path.resolve(import.meta.dirname, 'LuCodeBlock.vue')
  const sfc = fs.readFileSync(sfcPath, 'utf8')

  assert.ok(sfc.includes("useTemplateRef<HTMLDivElement>('codeRoot')"), 'should bind codeRoot template ref')
  assert.ok(sfc.includes("querySelector('pre code, code')?.textContent"), 'should read code text from rendered DOM')

  const handleCopyMatch = sfc.match(/async function handleCopy\(\)\s*\{[\s\S]*?\n\}/)
  assert.ok(handleCopyMatch, 'should define handleCopy()')
  assert.ok(
    !/\bcopyText\(\s*code\s*\)/.test(handleCopyMatch[0]),
    'handleCopy() must not reference the code prop directly',
  )
})
