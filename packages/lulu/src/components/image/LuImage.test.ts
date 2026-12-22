import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const preview = readFileSync(new URL('./LuImagePreview.vue', import.meta.url), 'utf8')
const image = readFileSync(new URL('./LuImage.vue', import.meta.url), 'utf8')

test('LuImagePreview supports clamped wheel zoom with scroll prevention and reset on open/close', () => {
  assert.match(preview, /@wheel\.prevent="handleWheel"/)
  assert.match(preview, /const MIN_SCALE = 0\.5/)
  assert.match(preview, /const MAX_SCALE = 4/)
  assert.match(preview, /@close="resetZoom"/)
  assert.match(preview, /function openPreview\(\) \{[\s\S]*?resetZoom\(\)/)
  assert.match(preview, /@dblclick="toggleZoom"/)
  assert.doesNotMatch(preview, /onMounted|v-on:|v-bind:|=>/)
})

test('LuImage keeps zoom logic out of the static path so preview=false stays 0 B JS', () => {
  assert.doesNotMatch(image, /wheel|scale|useTemplateRef|from 'vite-plugin-vue-static'/)
  assert.match(image, /v-if="preview"/)
})

test('image source files stay within the 400-line budget', () => {
  assert.ok(preview.split('\n').length <= 400)
})
