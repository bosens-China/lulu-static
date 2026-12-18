import test from 'node:test'
import assert from 'node:assert/strict'
import {
  clearCustomIcons,
  defineIcon,
  LU_ICON_PATHS,
  registerIcons,
  resolveIconMeta,
} from '../../utils/icons'

test('LuIcon registry maps every built-in icon name to non-empty SVG paths', () => {
  const names = Object.keys(LU_ICON_PATHS)
  assert.ok(names.length >= 30)
  for (const name of names) {
    const shapes = LU_ICON_PATHS[name as keyof typeof LU_ICON_PATHS]
    assert.ok(Array.isArray(shapes) && shapes.length > 0, `icon "${name}" has shapes`)
  }
})

test('LuIcon supports tree-shakeable defineIcon, paths prop, and custom registry resolution', () => {
  const customDef = defineIcon(['M1 1L23 23'], '0 0 32 32')
  const fromDef = resolveIconMeta({ icon: customDef })
  assert.equal(fromDef.viewBox, '0 0 32 32')
  assert.deepEqual(fromDef.paths, ['M1 1L23 23'])

  const fromPaths = resolveIconMeta({ paths: 'M0 0h10v10H0z', viewBox: '0 0 16 16' })
  assert.equal(fromPaths.viewBox, '0 0 16 16')
  assert.deepEqual(fromPaths.paths, ['M0 0h10v10H0z'])

  registerIcons({
    'brand-badge': defineIcon(['M2 2h20v20H2z'], '0 0 24 24'),
  })
  const fromRegistry = resolveIconMeta({ name: 'brand-badge' })
  assert.deepEqual(fromRegistry.paths, ['M2 2h20v20H2z'])
  clearCustomIcons()
})
