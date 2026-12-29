// 作品集数据。4 大板块 → 有详情文档的作品可点击展开。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'en', WorksLang> = {
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: '',
    phImageLabel: '',
    phButtonLabel: '',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'community',
        no: '01',
        title: 'Community & Leadership',
        tagline: 'Library Council · Artemis · IHF',
        items: [
          { name: 'Library Council', meta: 'Founding Member & Treasurer' },
          { name: 'Artemis', meta: 'Founder & Leader' },
          { name: 'IHF — It’s Humanity Foundation service group', meta: 'Founder & Leader' },
        ],
      },
      {
        id: 'stage',
        no: '02',
        title: 'Stage & Stories',
        tagline: 'Theatre · Fiction',
        items: [
          { name: 'Clue: High School Edition', meta: 'Assistant Director', tags: ['Current'] },
          { name: 'Honk! JR.', meta: 'Ugly', tags: ['Main character'] },
          { name: 'Aladdin JR.', meta: 'Jafar' },
          { name: 'Serialized fiction, published online', meta: '23.9K+ reads' },
        ],
      },
      {
        id: 'code',
        no: '03',
        title: 'Code',
        tagline: 'BrightChamps',
        items: [
          { name: 'Python', meta: 'Certificate' },
          { name: 'C++', meta: 'Certificate' },
          { name: 'Machine Learning', meta: 'Certificate' },
        ],
      },
      {
        id: 'craft',
        no: '04',
        title: 'Music & Craft',
        tagline: 'Piano · Nakshi kantha · Paper & petals',
        items: [
          { name: 'Piano — practical and theory', meta: 'Certificates & diplomas' },
          { name: 'Nakshi kantha', meta: 'Learning from my grandmother' },
          { name: 'Flower pressing', meta: 'Hobby' },
          { name: 'Origami', meta: 'Hobby' },
        ],
        awards: ['Duke of Edinburgh Bronze (Silver in progress)'],
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  community: `${import.meta.env.BASE_URL}works/covers/community.jpg`,
  stage: `${import.meta.env.BASE_URL}works/covers/stage.jpg`,
  code: `${import.meta.env.BASE_URL}works/covers/code.jpg`,
  craft: `${import.meta.env.BASE_URL}works/covers/craft.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
