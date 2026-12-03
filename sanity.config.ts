import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: '澜海纵横 CMS',

  projectId: 'pcvr4mby',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .id('root')
          .title('内容管理')
          .items([
            S.listItem()
              .id('siteSettings')
              .title('站点设置')
              .icon(() => '⚙️')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem()
              .id('hero')
              .title('首页 Hero')
              .icon(() => '🏠')
              .child(S.document().schemaType('hero').documentId('hero')),
            S.listItem()
              .id('solutions')
              .title('解决方案')
              .icon(() => '💡')
              .child(S.documentTypeList('solution').title('解决方案列表')),
            S.listItem()
              .id('caseStudies')
              .title('案例研究')
              .icon(() => '📁')
              .child(S.documentTypeList('caseStudy').title('案例研究列表')),
            S.listItem()
              .id('insights')
              .title('洞察文章')
              .icon(() => '📝')
              .child(S.documentTypeList('insight').title('洞察文章列表')),
            S.listItem()
              .id('navigation')
              .title('导航菜单')
              .icon(() => '🧭')
              .child(S.documentTypeList('navigation').title('导航菜单列表')),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})