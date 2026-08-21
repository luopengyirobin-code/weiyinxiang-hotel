import type { Metadata, Viewport } from 'next'
import './globals.css'
import { BASE_PATH, SITE_URL } from '@/lib/site-config'

/** 全局元数据（页面级会覆盖 title/description） */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: '义乌蔚印象设计师酒店 | 城市微度假 · 隐世空间',
  description:
    '蔚印象设计师酒店，安放在义乌城市之中的隐世空间。以设计、自然与慢生活为核心，提供安静而有呼吸感的城市微度假体验。',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: '义乌蔚印象设计师酒店',
    images: [`${BASE_PATH}/images/hero-main.svg`],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#211e1a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper text-ink">{children}</body>
    </html>
  )
}
