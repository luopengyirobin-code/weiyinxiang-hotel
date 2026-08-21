'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { BASE_PATH } from '@/lib/site-config'
import { localizePath } from '@/lib/i18n'

/**
 * 根路径：静态导出模式下无法用 permanentRedirect，
 * 改为客户端跳转 + <noscript> meta 刷新 + 可见链接兜底，统一进入中文首页。
 */
export default function RootPage() {
  const target = `${BASE_PATH}/zh/`

  useEffect(() => {
    window.location.replace(target)
  }, [target])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-paper px-6 text-center">
      <p className="font-display text-3xl tracking-[0.08em] text-ink">蔚印象</p>
      <p className="eyebrow text-stone">城市微度假 · 正在进入</p>
      <Link
        href={localizePath('/', 'zh')}
        className="link-line mt-2 text-[13px] tracking-[0.2em] uppercase text-ink"
      >
        进入首页
      </Link>
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
      </noscript>
    </div>
  )
}
