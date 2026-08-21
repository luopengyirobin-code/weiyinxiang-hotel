/**
 * SEO / GEO：为每个页面生成本地化 Metadata。
 * generateMetadata 仅在 Server Component 中生效，页面文件引用这里的构造器。
 */
import type { Metadata } from 'next'
import { isLocale, type Locale } from '@/lib/i18n'
import { brand, pageTitles } from '@/lib/content'
import { BASE_PATH, SITE_URL } from '@/lib/site-config'

type PageParams = Promise<{ locale: string }>

async function resolveLocale(params: PageParams): Promise<Locale> {
  const { locale } = await params
  return isLocale(locale) ? locale : 'zh'
}

/** 生成 hreflang 交替链接（含 basePath，指向真实 Pages 地址） */
function alternates(locale: Locale, path: string) {
  const zhPath = `${BASE_PATH}${path === '/' ? '/zh' : `/zh${path}`}`
  const enPath = `${BASE_PATH}/en${path === '/' ? '' : path}`
  return {
    languages: {
      'zh-CN': zhPath,
      en: enPath,
      'x-default': zhPath,
    },
  }
}

interface PageCopy {
  title: string
  description: string
}

const pageCopy: Record<Locale, Record<string, PageCopy>> = {
  zh: {
    home: {
      title: '义乌蔚印象设计师酒店 | 城市微度假 · 隐世空间',
      description:
        '蔚印象设计师酒店，安放在义乌城市之中的隐世空间。以设计、自然与慢生活为核心，提供安静而有呼吸感的城市微度假体验。',
    },
    hotel: {
      title: '酒店故事 | 蔚印象设计师酒店 · 义乌',
      description:
        '蔚印象的品牌故事与设计理念：不堆砌、不炫耀，以光、木质与石材构筑克制而温润的空间语言。',
    },
    rooms: {
      title: '客房空间 | 蔚印象设计师酒店 · 义乌',
      description:
        '四款客房：隐庐、庭院景观房、光语套房与云居复式。以自然材质构建安静睡眠空间，让旅人在城市中恢复能量。',
    },
    experience: {
      title: '入住体验 | 蔚印象设计师酒店 · 义乌',
      description:
        '晨光早餐、午后茶歇、静夜好眠与管家服务——住进蔚印象，是进入一种不赶时间的城市生活节奏。',
    },
    explore: {
      title: '城市探索 | 蔚印象设计师酒店 · 义乌',
      description:
        '义乌不止于市场：国际商贸城、佛堂古镇、义乌江畔与鸡鸣山。一次 48 小时的城市微度假行程，从这里开始。',
    },
    contact: {
      title: '联系我们 | 蔚印象设计师酒店 · 义乌',
      description:
        '义乌市蔚印象设计师酒店位于浙江省金华市义乌市稠州中路 128 号。欢迎通过电话与邮件联系预订。',
    },
  },
  en: {
    home: {
      title: 'Wei Yinxiang Designer Hotel, Yiwu | City Micro-Escape',
      description:
        'Wei Yinxiang Designer Hotel is a hidden sanctuary within the city of Yiwu — a calm, breathable micro-escape built on design, nature and slow living.',
    },
    hotel: {
      title: 'The Hotel | Wei Yinxiang Designer Hotel, Yiwu',
      description:
        'The story and design philosophy of Wei Yinxiang — no excess, no showing off; a restrained spatial language of light, timber and stone.',
    },
    rooms: {
      title: 'Rooms | Wei Yinxiang Designer Hotel, Yiwu',
      description:
        'Four rooms: Hidden Retreat, Courtyard, Light & Timber Suite and Cloud Loft. Quiet sleeping spaces built from natural materials.',
    },
    experience: {
      title: 'The Stay | Wei Yinxiang Designer Hotel, Yiwu',
      description:
        "Morning breakfast, afternoon tea, a deep night's sleep and guest care — staying at Wei Yinxiang is entering an unhurried rhythm.",
    },
    explore: {
      title: 'Explore Yiwu | Wei Yinxiang Designer Hotel',
      description:
        'Yiwu beyond the market: Trade City, Fotang Ancient Town, the riverside and Jiming Hill. A 48-hour micro-escape begins here.',
    },
    contact: {
      title: 'Contact | Wei Yinxiang Designer Hotel, Yiwu',
      description:
        'Wei Yinxiang Designer Hotel is at No.128 Chouzhou Middle Rd, Yiwu, Zhejiang, China. Reach us by phone or email.',
    },
  },
}

export function pageMetadata(page: string, params: PageParams): Promise<Metadata> {
  return (async () => {
    const locale = await resolveLocale(params)
    const copy = pageCopy[locale][page]
    const b = brand(locale)
    return {
      title: copy.title,
      description: copy.description,
      alternates: alternates(locale, page === 'home' ? '/' : `/${page}`),
      openGraph: {
        title: copy.title,
        description: copy.description,
        type: 'website',
        siteName: `${b.name} ${b.typeLabel}`,
        locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      },
    }
  })()
}

export const homeMetadata = (params: PageParams) => pageMetadata('home', params)
export const hotelMetadata = (params: PageParams) => pageMetadata('hotel', params)
export const roomsMetadata = (params: PageParams) => pageMetadata('rooms', params)
export const experienceMetadata = (params: PageParams) => pageMetadata('experience', params)
export const exploreMetadata = (params: PageParams) => pageMetadata('explore', params)
export const contactMetadata = (params: PageParams) => pageMetadata('contact', params)

/** 供 <html lang> 使用 */
export const langOf = (locale: Locale) => (locale === 'zh' ? 'zh-CN' : 'en')

export { pageTitles }
