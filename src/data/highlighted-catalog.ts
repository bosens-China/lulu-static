import { highlightCodeBlock } from '../utils/markdown-docs'
import { QUICK_START_SNIPPET, VITE_CONFIG_SNIPPET } from './components-catalog'

export const VITE_CONFIG_HTML = await highlightCodeBlock(VITE_CONFIG_SNIPPET, 'ts')
export const QUICK_START_HTML = await highlightCodeBlock(QUICK_START_SNIPPET, 'vue')

export async function highlightVueSnippet(code: string): Promise<string> {
  return highlightCodeBlock(code, 'vue')
}

export async function highlightTsSnippet(code: string): Promise<string> {
  return highlightCodeBlock(code, 'ts')
}

export async function highlightCssSnippet(code: string): Promise<string> {
  return highlightCodeBlock(code, 'css')
}
