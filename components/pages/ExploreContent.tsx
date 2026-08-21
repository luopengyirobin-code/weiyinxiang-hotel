'use client'

import { useLocale } from '@/components/LocaleProvider'
import { explore } from '@/lib/content'
import { localizePath } from '@/lib/i18n'
import { FadeIn, ParallaxImage, StaggerGroup, StaggerItem } from '@/components/motion'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { ButtonLink } from '@/components/Buttons'
import { Clock } from 'lucide-react'

/** 城市探索页：义乌微度假目的地 + 48 小时行程 */
export default function ExploreContent() {
  const locale = useLocale()
  const data = explore(locale)

  return (
    <div>
      <PageHero
        image="/images/home-explore.svg"
        eyebrow={data.intro.eyebrow}
        title={data.intro.title}
        subtitle={data.intro.text}
      />

      {/* 目的地 */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux space-y-20 md:space-y-28">
          {data.places.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <article key={p.id} className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
                <div className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
                  <FadeIn>
                    <ParallaxImage src={p.image} alt={p.name} className="aspect-[16/10]" />
                  </FadeIn>
                </div>
                <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
                  <FadeIn>
                    <p className="font-display text-5xl text-sand">{p.num}</p>
                    <h2 className="mt-4 font-display text-3xl text-ink">{p.name}</h2>
                    <div className="hairline my-6 w-12 bg-ink/25" />
                    <p className="text-[15px] leading-[2] text-stone">{p.text}</p>
                  </FadeIn>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* 48 小时行程 */}
      <section className="bg-paper-warm py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow={data.itineraries.eyebrow} title={data.itineraries.title} />
          <StaggerGroup className="mt-14 grid gap-8 md:mt-20 md:grid-cols-2">
            {data.itineraries.days.map((day, di) => (
              <StaggerItem key={di}>
                <div className="flex h-full flex-col bg-paper p-8 md:p-10">
                  <div className="flex items-center gap-3 text-sage-deep">
                    <Clock className="size-4" strokeWidth={1.5} />
                    <p className="eyebrow">{locale === 'zh' ? `DAY ${di + 1}` : `DAY ${di + 1}`}</p>
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-ink">{day.title}</h3>
                  <div className="hairline my-6 w-10 bg-ink/20" />
                  <ol className="space-y-4">
                    {day.steps.map((step, si) => (
                      <li key={si} className="flex items-start gap-4 text-[14px] leading-relaxed text-ink/80">
                        <span className="mt-0.5 font-display text-stone-soft">{String(si + 1).padStart(2, '0')}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <FadeIn className="mt-14 text-center">
            <ButtonLink href={localizePath('/contact', locale)} variant="ghost">
              {locale === 'zh' ? '咨询行程安排' : 'Plan your stay'}
            </ButtonLink>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
