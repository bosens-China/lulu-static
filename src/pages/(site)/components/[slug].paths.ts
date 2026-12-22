import { definePaths } from 'vite-plugin-vue-static'
import { compileComponentMarkdown, loadAllComponentMetas } from '../../../utils/markdown-docs'

export default definePaths(async function getComponentPaths() {
  const metas = loadAllComponentMetas()
  return Promise.all(
    metas.map(async (item, index) => {
      const prev = index > 0 ? metas[index - 1] : null
      const next = index < metas.length - 1 ? metas[index + 1] : null
      const compiled = await compileComponentMarkdown(item.dir)
      return {
        params: { slug: item.slug },
        props: {
          doc: compiled.meta,
          sections: compiled.sections,
          toc: compiled.toc,
          prevSlug: prev?.slug ?? '',
          prevName: prev ? `${prev.name} · ${prev.title}` : '',
          nextSlug: next?.slug ?? '',
          nextName: next ? `${next.name} · ${next.title}` : '',
        },
        meta: {
          title: `${item.name} ${item.title} — LuLu Static`,
          description: item.summary,
          lang: 'zh-CN',
        },
      }
    }),
  )
})
