import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import { vueStatic } from 'vite-plugin-vue-static'

const repoRoot = fileURLToPath(new URL('../../../../../', import.meta.url))

const DYNAMIC_PROP_PAGE = `<script setup lang="ts">
import { computed, ref } from 'vite-plugin-vue-static'
import LuButton from '@vue-static-template/lulu/LuButton.vue'

const dark = ref(false)
const iconName = computed(() => (dark.value ? 'moon' : 'sun'))

function toggle() {
  dark.value = !dark.value
}
</script>

<template>
  <LuButton :icon="iconName" @click="toggle">主题</LuButton>
</template>
`

const ICON_SLOT_PAGE = `<script setup lang="ts">
import { ref } from 'vite-plugin-vue-static'
import LuButton from '@vue-static-template/lulu/LuButton.vue'
import LuIcon from '@vue-static-template/lulu/LuIcon.vue'

const dark = ref(false)

function toggle() {
  dark.value = !dark.value
}
</script>

<template>
  <LuButton @click="toggle">
    <template #icon>
      <LuIcon v-show="!dark" name="sun" />
      <LuIcon v-show="dark" name="moon" />
    </template>
    主题
  </LuButton>
</template>
`

function collectFiles(dir: string, ext: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    return entry.isDirectory() ? collectFiles(full, ext) : full.endsWith(ext) ? [full] : []
  })
}

/** Compiles a single-page project with the real vite-plugin-vue-static and returns every emitted JS chunk. */
async function compilePage(page: string): Promise<{ html: string; chunks: Record<string, string> }> {
  const root = mkdtempSync(join(repoRoot, '.tmp-lu-button-test-'))
  try {
    mkdirSync(join(root, 'pages'))
    writeFileSync(join(root, 'pages', 'index.vue'), page)
    await build({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [vueStatic({ pagesDir: 'pages', cleanUrls: false })],
      build: { outDir: 'out', emptyOutDir: true },
    })
    const out = join(root, 'out')
    const chunks: Record<string, string> = {}
    for (const file of collectFiles(out, '.js')) {
      chunks[file.slice(out.length + 1)] = readFileSync(file, 'utf8')
    }
    return { html: readFileSync(join(out, 'index.html'), 'utf8'), chunks }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

/** Returns chunk names that call `name(...)` without declaring or importing it. */
function findUnboundHelper(chunks: Record<string, string>, name: string): string[] {
  const used = new RegExp(`\\b${name}\\(`)
  const declared = new RegExp(
    `function\\s+${name}\\b|import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}|(?:const|let|var)\\s+${name}\\b`,
  )
  return Object.entries(chunks)
    .filter(([, code]) => used.test(code) && !declared.test(code))
    .map(([file]) => file)
}

test('LuButton #icon slot + v-show switches static icons without resolveIconMeta or extra component JS', async () => {
  const { html, chunks } = await compilePage(ICON_SLOT_PAGE)
  assert.deepEqual(findUnboundHelper(chunks, 'resolveIconMeta'), [])
  assert.equal(Object.keys(chunks).some((file) => file.includes('components/lu-button')), false)
  assert.equal((html.match(/<svg\b/g) ?? []).length, 2)
  assert.match(html, /display: none/)
  const pageChunk = Object.values(chunks).join('\n')
  assert.match(pageChunk, /style\.display/)
})

test(
  'LuButton reactive :icon forwards resolveIconMeta into the compiled chunk (upstream vite-plugin-vue-static 0.16.0 bug)',
  { todo: 'vite-plugin-vue-static@0.16.0 emits resolveIconMeta(...) in lu-button.js without importing it; use the #icon slot + v-show until fixed upstream' },
  async () => {
    const { chunks } = await compilePage(DYNAMIC_PROP_PAGE)
    assert.deepEqual(findUnboundHelper(chunks, 'resolveIconMeta'), [])
  },
)

test('LuButton static :icon keeps the button at 0 B JS', async () => {
  const { chunks } = await compilePage(
    `<script setup lang="ts">
import LuButton from '@vue-static-template/lulu/LuButton.vue'
</script>

<template>
  <LuButton icon="zap">发布构建</LuButton>
</template>
`,
  )
  assert.deepEqual(Object.keys(chunks), [])
})
