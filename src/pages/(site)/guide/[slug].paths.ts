import { definePaths } from 'vite-plugin-vue-static'
import { compileGuideMarkdown, loadAllGuideMetas } from '../../../utils/guide-docs'

export default definePaths(async function getGuidePaths() {
  const metas = loadAllGuideMetas()
  const nonIndex = metas.filter((item) => !item.isIndex)
  return Promise.all(
    nonIndex.map(async (item) => {
      const idx = metas.findIndex((m) => m.slug === item.slug)
      const prev = idx > 0 ? metas[idx - 1] : null
      const next = idx < metas.length - 1 ? metas[idx + 1] : null
      const compiled = await compileGuideMarkdown(item.slug)
      return {
        params: { slug: item.slug },
        props: {
          doc: compiled.meta,
          html: compiled.html,
          toc: compiled.toc,
          prevSlug: prev?.slug ?? '',
          prevIsIndex: Boolean(prev?.isIndex),
          prevTitle: prev?.title ?? '',
          nextSlug: next?.slug ?? '',
          nextIsIndex: Boolean(next?.isIndex),
          nextTitle: next?.title ?? '',
        },
        meta: {
          title: `${item.title} — LuLu Static 使用指南`,
          description: item.summary,
          lang: 'zh-CN',
        },
      }
    }),
  )
})
