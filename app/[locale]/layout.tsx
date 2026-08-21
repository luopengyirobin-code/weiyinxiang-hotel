import { notFound } from 'next/navigation'
import { isLocale, locales } from '@/lib/i18n'
import LocaleProvider from '@/components/LocaleProvider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AIAssistant from '@/components/AIAssistant'
import { hotelSchema } from '@/lib/schema'

/** 预渲染 zh / en 两种语言 */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

/** 语言布局：注入语言上下文 + 全局 UI + Hotel 实体 JSON-LD */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()

  const schema = hotelSchema(raw)
  const jsonLd = JSON.stringify(schema).replace(/</g, '\\u003c')

  return (
    <LocaleProvider locale={raw}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <AIAssistant />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </LocaleProvider>
  )
}
