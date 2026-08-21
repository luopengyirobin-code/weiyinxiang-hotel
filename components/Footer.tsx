'use client'

import Link from 'next/link'
import { useLocale } from '@/components/LocaleProvider'
import { localizePath } from '@/lib/i18n'
import { brand, contact, footer, nav } from '@/lib/content'

/** 底部：品牌 + 导航 + 联系，深色克制风格 */
export default function Footer() {
  const locale = useLocale()
  const b = brand(locale)
  const f = footer(locale)
  const c = contact(locale)
  const items = nav(locale)

  return (
    <footer className="bg-ink text-bone">
      <div className="container-lux pb-10 pt-20">
        <div className="grid gap-14 md:grid-cols-12">
          {/* 品牌 */}
          <div className="md:col-span-5">
            <p className="font-display text-3xl tracking-[0.08em]">{b.name}</p>
            <p className="mt-2 text-[10px] tracking-[0.34em] text-bone/50">{b.nameLatin}</p>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-bone/65">{f.tagline}</p>
            <p className="mt-8 text-[11px] tracking-[0.2em] uppercase text-bone/35">{f.note}</p>
          </div>

          {/* 导航 */}
          <div className="md:col-span-3">
            <p className="eyebrow text-bone/40">{f.linksTitle}</p>
            <ul className="mt-6 space-y-3">
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localizePath(item.path, locale)}
                    className="link-line text-[13.5px] text-bone/75 transition-colors hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系 */}
          <div className="md:col-span-4">
            <p className="eyebrow text-bone/40">{f.contactTitle}</p>
            <address className="mt-6 space-y-3 text-[13.5px] not-italic leading-relaxed text-bone/75">
              <p>{c.address}</p>
              <p>
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="link-line">
                  {c.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${c.email}`} className="link-line">
                  {c.email}
                </a>
              </p>
              <p className="pt-2 text-bone/50">
                {c.checkIn} · {c.checkOut}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 border-t border-bone/12 pt-8">
          <div className="flex flex-col items-start justify-between gap-4 text-[12px] text-bone/40 md:flex-row md:items-center">
            <p>{f.rights}</p>
            <p className="tracking-[0.18em] uppercase">Yiwu · Zhejiang · China</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
