/** 语言相关基础工具 */

export type Locale = 'zh' | 'en'

export const locales: Locale[] = ['zh', 'en']

export const defaultLocale: Locale = 'zh'

export function isLocale(value: string | undefined): value is Locale {
  return value === 'zh' || value === 'en'
}

/** 从「中/英」本地化对象中取出当前语言内容，缺省回退中文 */
export function pick<T>(obj: Record<Locale, T> | undefined, locale: Locale): T | undefined {
  if (!obj) return undefined
  return obj[locale] ?? obj.zh
}

/** 为当前语言生成带前缀的路径（中文无前缀） */
export function localizePath(path: string, locale: Locale): string {
  if (locale === 'zh') return path === '/' ? '/' : path
  return path === '/' ? '/en' : `/en${path}`
}
