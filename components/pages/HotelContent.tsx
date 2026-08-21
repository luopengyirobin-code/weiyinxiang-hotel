'use client'

import { useLocale } from '@/components/LocaleProvider'
import { brand, philosophy, service, story } from '@/lib/content'
import { localizePath } from '@/lib/i18n'
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/motion'
import Picture from '@/components/Picture'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { ButtonLink } from '@/components/Buttons'
import { Check } from 'lucide-react'

/** 酒店页：品牌故事 / 设计理念 / 服务理念 */
export default function HotelContent() {
  const locale = useLocale()
  const b = brand(locale)
  const s = story(locale)
  const phi = philosophy(locale)
  const sv = service(locale)

  return (
    <div>
      <PageHero
        image="/images/about.svg"
        eyebrow={s.eyebrow}
        title={s.title}
        subtitle={s.lead}
      />

      {/* 品牌故事 */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-lux">
          <div className="grid gap-12 md:grid-cols-12">
            <FadeIn className="md:col-span-4">
              <p className="eyebrow text-stone">STORY · 故事</p>
              <div className="hairline mt-6 w-16 bg-ink/25" />
            </FadeIn>
            <div className="md:col-span-8">
              <StaggerGroup className="space-y-8">
                {s.paragraphs.map((p, i) => (
                  <StaggerItem key={i}>
                    <p className="text-[16px] leading-[2.1] text-ink/85 md:text-[17px]">{p}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* 设计理念 */}
      <section className="bg-paper-warm py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow={phi.eyebrow} title={phi.title} />
          <StaggerGroup className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
            {phi.items.map((item) => (
              <StaggerItem key={item.num}>
                <div className="h-full border border-line bg-paper p-8">
                  <p className="font-display text-4xl text-sage">{item.num}</p>
                  <h3 className="mt-5 text-lg tracking-wide text-ink">{item.title}</h3>
                  <div className="hairline my-5 w-10 bg-ink/20" />
                  <p className="text-[14px] leading-[1.9] text-stone">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 服务理念 */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow={sv.eyebrow}
                title={sv.title}
                text={sv.text}
              />
              <StaggerGroup className="mt-10 space-y-5">
                {sv.points.map((p, i) => (
                  <StaggerItem key={i}>
                    <div className="flex items-start gap-4">
                      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-sage/50 text-sage-deep">
                        <Check className="size-3" strokeWidth={2} />
                      </span>
                      <p className="text-[15px] leading-relaxed text-ink/85">{p}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
            <FadeIn>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Picture src="/images/experience/care.svg" alt={sv.title} fill />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 结语 CTA */}
      <section className="bg-ink py-24 text-center text-bone md:py-32">
        <div className="container-lux">
          <FadeIn>
            <p className="font-display text-2xl leading-relaxed md:text-4xl md:leading-relaxed">
              「{b.slogan}」
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={localizePath('/rooms', locale)}>
                {locale === 'zh' ? '前往客房空间' : 'View rooms'}
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
