import { highlightCode } from 'vite-plugin-vue-static'
import { QUICK_START_SNIPPET } from './components-catalog'

export const QUICK_START_HTML = await highlightCode(QUICK_START_SNIPPET, 'vue')

export async function highlightVueSnippet(code: string): Promise<string> {
  return highlightCode(code, 'vue')
}

export async function highlightTsSnippet(code: string): Promise<string> {
  return highlightCode(code, 'ts')
}

export async function highlightCssSnippet(code: string): Promise<string> {
  return highlightCode(code, 'css')
}
