/**
 * Schema.org 结构化数据（JSON-LD）。
 * GEO 优化：让 AI 搜索引擎与助手能准确理解酒店实体与常见问题。
 */
import type { Locale } from '@/lib/i18n'
import { brand, contact, faq } from '@/lib/content'
import { SITE_URL } from '@/lib/site-config'

/** Hotel 实体 */
export function hotelSchema(locale: Locale) {
  const b = brand(locale)
  const c = contact(locale)
  return {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LodgingBusiness'],
    '@id': `${SITE_URL}/#hotel`,
    name: '义乌市蔚印象设计师酒店',
    alternateName: 'Wei Yinxiang Designer Hotel, Yiwu',
    description: b.slogan,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-main.svg`,
    telephone: c.phone,
    email: c.email,
    priceRange: '$$',
    keywords: '设计酒店, 城市微度假, 义乌, 设计师酒店, Designer Hotel, City Micro-escape, Yiwu, 隐世空间',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '稠州中路 128 号',
      addressLocality: '义乌市',
      addressRegion: '浙江省',
      postalCode: '322000',
      addressCountry: 'CN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 29.3056,
      longitude: 120.075,
    },
    checkinTime: '14:00',
    checkoutTime: '12:00',
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: '免费高速无线网络', value: true },
      { '@type': 'LocationFeatureSpecification', name: '庭院与屋顶花园', value: true },
      { '@type': 'LocationFeatureSpecification', name: '餐厅 · 晨光早餐', value: true },
      { '@type': 'LocationFeatureSpecification', name: '大堂书吧', value: true },
      { '@type': 'LocationFeatureSpecification', name: '智能客房 · AI 原生体验', value: true },
    ],
    additionalProperty: {
      '@type': 'PropertyValue',
      name: '酒店类型',
      value: 'Design Hotel · 设计师酒店 · 城市微度假',
    },
    knowsAbout: ['城市微度假', '设计美学', '慢生活', '义乌', 'AI 原生酒店'],
    inLanguage: locale,
  }
}

/** FAQPage */
export function faqSchema(locale: Locale) {
  const f = faq(locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: f.items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}
