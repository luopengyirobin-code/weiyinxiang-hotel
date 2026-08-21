'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocale } from '@/components/LocaleProvider'
import { localizePath, type Locale } from '@/lib/i18n'
import { nav, brand } from '@/lib/content'
import { EASE } from '@/components/motion'

/** 判断当前路由是否为某个导航项 */
function isActive(pathname: string, path: string): boolean {
  const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/, '') || '/'
  if (path === '/') return stripped === '/'
  return stripped.startsWith(path)
}

/** 中文 / EN 语言切换 */
function LocaleSwitch({
  locale,
  onNavigate,
  dark,
}: {
  locale: Locale
  onNavigate?: () => void
  dark?: boolean
}) {
  const pathname = usePathname()
  const router = useRouter()
  const other: Locale = locale === 'zh' ? 'en' : 'zh'

  function switchTo(next: Locale) {
    const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/, '') || '/'
    router.push(localizePath(stripped, next))
    onNavigate?.()
  }

  return (
    <div className={`flex items-center gap-1 text-[12px] tracking-[0.18em] ${dark ? 'text-bone/80' : 'text-ink/80'}`}>
      <button
        onClick={() => switchTo('zh')}
        className={`px-1.5 py-1 transition-opacity ${locale === 'zh' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
        aria-pressed={locale === 'zh'}
      >
        中
      </button>
      <span className="opacity-30">/</span>
      <button
        onClick={() => switchTo('en')}
        className={`px-1.5 py-1 transition-opacity ${locale === 'en' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
    </div>
  )
}

export default function Header() {
  const locale = useLocale()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const items = nav(locale)
  const b = brand(locale)
  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          solid ? 'border-b border-line/70 bg-paper/90 text-ink backdrop-blur-md' : 'bg-transparent text-bone'
        }`}
      >
        <div className="container-lux flex h-20 items-center justify-between">
          {/* 品牌字标 */}
          <Link
            href={localizePath('/', locale)}
            className="group flex items-baseline gap-3"
            aria-label={`${b.name} ${b.typeLabel}`}
          >
            <span className="font-display text-2xl tracking-[0.08em]">{b.name}</span>
            <span
              className={`hidden text-[10px] tracking-[0.34em] sm:inline ${
                solid ? 'text-stone' : 'text-bone/70'
              }`}
            >
              {b.nameLatin}
            </span>
          </Link>

          {/* 桌面导航 */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
            {items.map((item) => (
              <Link
                key={item.key}
                href={localizePath(item.path, locale)}
                className={`link-line text-[12.5px] tracking-[0.2em] uppercase transition-opacity ${
                  isActive(pathname, item.path) ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="ml-2 border-l border-current/20 pl-6">
              <LocaleSwitch locale={locale} dark={!solid} />
            </div>
          </nav>

          {/* 移动端：语言 + 汉堡 */}
          <div className="flex items-center gap-5 md:hidden">
            <LocaleSwitch locale={locale} dark={!solid} />
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? '关闭菜单' : '打开菜单'}
              aria-expanded={open}
              className="relative flex h-10 w-10 items-center justify-center"
            >
              <span
                className={`block h-px w-6 transition-all duration-500 ${open ? 'translate-y-0 rotate-45 bg-bone' : '-translate-y-1 bg-current'}`}
              />
              <span
                className={`block h-px w-6 transition-all duration-500 ${open ? 'translate-y-0 -rotate-45 bg-bone' : 'translate-y-1 bg-current'}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* 移动端全屏菜单 */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 text-bone md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="移动端导航">
              {items.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease: EASE }}
                >
                  <Link
                    href={localizePath(item.path, locale)}
                    onClick={() => setOpen(false)}
                    className={`block py-3 font-display text-4xl ${
                      isActive(pathname, item.path) ? 'text-bone' : 'text-bone/55'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-12 border-t border-bone/15 pt-8"
            >
              <p className="eyebrow text-bone/40">{b.tagline}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
