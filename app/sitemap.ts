import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-config'
import { locales } from '@/lib/i18n'

export const dynamic = 'force-static'

/** 站点地图：两种语言 × 全部页面（带尾斜杠，匹配 GitHub Pages 静态结构） */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/hotel', '/rooms', '/experience', '/explore', '/contact']
  return locales.flatMap((locale) =>
    paths.map((p) => ({
      url: `${SITE_URL}/${locale}${p}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.8,
    })),
  )
}
