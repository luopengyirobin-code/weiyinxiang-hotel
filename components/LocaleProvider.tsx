'use client'

import { createContext, useContext, useEffect } from 'react'
import type { Locale } from '@/lib/i18n'

const LocaleContext = createContext<Locale>('zh')

/** 读取当前语言（由 [locale]/layout 注入） */
export function useLocale(): Locale {
  return useContext(LocaleContext)
}

/** 注入语言上下文，并同步 <html lang> */
export default function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
  }, [locale])

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}
