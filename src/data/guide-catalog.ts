import {
  GUIDE_GROUP_ORDER,
  compileGuideMarkdown,
  loadAllGuideMetas,
  type CompiledGuideDoc,
  type GuideGroup,
  type GuideMeta,
} from '../utils/guide-docs'

export { GUIDE_GROUP_ORDER }
export type { CompiledGuideDoc, GuideGroup, GuideMeta }

export const GUIDES_CATALOG: readonly GuideMeta[] = loadAllGuideMetas()
export const GETTING_STARTED_DOC: CompiledGuideDoc = await compileGuideMarkdown('getting-started')
