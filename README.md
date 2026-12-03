# Lanhai CMS Studio · 澜海内容管理后台

> A customized [Sanity Studio](https://www.sanity.io/studio) CMS for the Lanhai Zongheng corporate website — bilingual (中文 / English), schema-driven, and designed for non-technical editors.

一个基于 Sanity Studio 定制的双语内容管理后台，为「澜海纵横」官网提供可视化内容编辑能力。编辑无需改代码即可维护首页、解决方案、案例、洞察文章与导航。

---

## Highlights · 项目亮点

- **Bilingual-first schema**：所有业务字段成对提供 `*Zh` / `*En`，前台按语言自动取值，避免后期补翻译。
- **Editor-friendly structure**：把零散文档组织成「站点设置 / 首页 Hero / 解决方案 / 案例 / 洞察 / 导航」六个入口，单例文档固定 `documentId`，编辑不会建出重复首页。
- **Real-time content**：借助 Sanity 的实时数据层，发布后前台通过 revalidate tag 增量更新。
- **Typed schemas**：TypeScript 定义 schema，字段校验与预览可随类型演进。

## Tech Stack · 技术栈

| Layer | Choice |
| --- | --- |
| Studio | Sanity Studio v6 |
| UI | React 19 + styled-components |
| Language | TypeScript |
| Tooling | pnpm / ESLint / Prettier |
| Data | Sanity Content Lake (project `pcvr4mby`, dataset `production`) |

## Content Model · 内容模型

```mermaid
erDiagram
    siteSettings ||--o{ navigation : configures
    hero ||--|| siteSettings : used_by
    solution ||--o{ caseStudy : related
    insight }o--|| siteSettings : published_on

    siteSettings {
        string siteNameZh
        string siteNameEn
        string defaultTitleZh
        string defaultTitleEn
        string googleAnalyticsId
    }
    hero {
        string titleZh
        string titleEn
        image backgroundImage
    }
    solution {
        string verbZh
        string verbEn
        string titleZh
        string titleEn
        array itemsZh
        array itemsEn
        number order
    }
    caseStudy {
        string titleZh
        string titleEn
        slug slug
        image coverImage
        boolean featured
    }
    insight {
        string titleZh
        string titleEn
        text contentZh
        text contentEn
        datetime publishedAt
    }
    navigation {
        string location
        array items
    }
```

## Getting Started · 本地运行

```bash
pnpm install
pnpm dev        # http://localhost:3333
```

Other scripts:

```bash
pnpm build      # build the studio
pnpm deploy     # deploy to sanity.studio
```

> Requires a Sanity account with access to project `pcvr4mby`. To use your own project, update `projectId` / `dataset` in `sanity.config.ts`.

## Project Structure · 目录结构

```text
schemaTypes/
  index.ts        # schema registry
  siteSettings.ts # global settings (single document)
  hero.ts         # homepage hero (single document)
  solution.ts     # service / solution documents
  caseStudy.ts    # customer case studies
  insight.ts      # blog / insight articles
  navigation.ts   # menus + nav items
sanity.config.ts  # studio config & custom desk structure
sanity.cli.ts
```

## Why This Project · 可作为简历展示的点

- 独立完成从内容建模、后台信息架构到前台数据契约的完整 CMS 设计。
- 用「单例 document + 固定 ID」解决首页配置被重复创建的问题。
- 通过双语字段与稳定的 `_type` 约定，让内容团队与开发解耦。

## License

Private project. Code shared for portfolio review only.
