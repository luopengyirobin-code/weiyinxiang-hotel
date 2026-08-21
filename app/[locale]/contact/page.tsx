import { contactMetadata } from '@/lib/seo'
import { faqSchema } from '@/lib/schema'
import { isLocale } from '@/lib/i18n'
import ContactContent from '@/components/pages/ContactContent'

export const generateMetadata = contactMetadata

/** 联系我们：联系信息 + 常见问题（含 FAQPage 结构化数据） */
export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const safeLocale = isLocale(locale) ? locale : 'zh'
  const jsonLd = JSON.stringify(faqSchema(safeLocale)).replace(/</g, '\\u003c')

  return (
    <>
      <ContactContent />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  )
}
