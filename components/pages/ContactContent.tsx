'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone, Plus } from 'lucide-react'
import { useLocale } from '@/components/LocaleProvider'
import { brand, contact, faq } from '@/lib/content'
import { FadeIn, StaggerGroup, StaggerItem, EASE } from '@/components/motion'
import Picture from '@/components/Picture'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'

/** 联系我们页：联系信息 + 常见问题（可展开） */
export default function ContactContent() {
  const locale = useLocale()
  const b = brand(locale)
  const c = contact(locale)
  const f = faq(locale)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const infoItems = [
    { icon: MapPin, label: locale === 'zh' ? '地址' : 'Address', value: c.address, href: undefined },
    { icon: Phone, label: locale === 'zh' ? '电话' : 'Phone', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
  ]

  return (
    <div>
      <PageHero
        image="/images/contact-map.svg"
        eyebrow={locale === 'zh' ? 'CONTACT · 联系我们' : 'CONTACT'}
        title={locale === 'zh' ? '联系我们' : 'Contact'}
        subtitle={locale === 'zh' ? '欢迎来蔚印象，或先与我们说说话。' : 'Welcome to Wei Yinxiang — or let us talk first.'}
      />

      {/* 联系信息 */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={locale === 'zh' ? 'FIND US · 找到我们' : 'FIND US'}
              title={locale === 'zh' ? '在城市中心，\n一处安静的坐标' : 'In the city centre, \na quiet coordinate'}
            />
            <StaggerGroup className="mt-12 space-y-8">
              {infoItems.map((item) => (
                <StaggerItem key={item.label}>
                  <div className="flex items-start gap-5">
                    <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-sage-deep">
                      <item.icon className="size-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="eyebrow text-stone">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="link-line mt-2 inline-block text-[16px] text-ink">
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-2 text-[16px] text-ink">{item.value}</p>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
              <StaggerItem>
                <div className="flex items-start gap-5">
                  <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-sage-deep">
                    <Clock className="size-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="eyebrow text-stone">{locale === 'zh' ? '营业时间' : 'Hours'}</p>
                    <p className="mt-2 text-[16px] text-ink">
                      {c.checkIn} · {c.checkOut}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>

            <FadeIn delay={0.2}>
              <div className="mt-12 rounded-2xl border border-line bg-paper-warm p-6">
                <p className="eyebrow text-sage-deep">{locale === 'zh' ? '预订说明' : 'Booking note'}</p>
                <p className="mt-3 text-[13.5px] leading-[1.9] text-stone">
                  {locale === 'zh'
                    ? `本官网为品牌展示站点，暂未开放在线预订。欢迎致电 ${c.phone} 或发送邮件，管家将协助你安排入住。`
                    : `This website is a brand showcase and does not yet offer online booking. Please call ${c.phone} or email us — our team will assist with your stay.`}
                </p>
              </div>
            </FadeIn>
          </div>

          {/* 地图占位 */}
          <FadeIn className="md:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Picture src="/images/contact-map.svg" alt={`${b.name} 位置示意`} fill />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 常见问题 */}
      <section className="bg-paper-warm py-24 md:py-32">
        <div className="container-lux max-w-3xl">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} />
          <div className="mt-14">
            {f.items.map((item, i) => {
              const open = openIndex === i
              return (
                <div key={i} className="border-b border-line">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <h3 className="font-display text-lg text-ink md:text-xl">{item.q}</h3>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink/25 text-ink"
                    >
                      <Plus className="size-4" strokeWidth={1.5} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 text-[14.5px] leading-[2] text-stone">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
