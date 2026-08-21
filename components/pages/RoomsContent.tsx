'use client'

import { useLocale } from '@/components/LocaleProvider'
import { rooms } from '@/lib/content'
import { localizePath } from '@/lib/i18n'
import { FadeIn, ParallaxImage, StaggerGroup, StaggerItem } from '@/components/motion'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { ButtonLink } from '@/components/Buttons'
import { Check } from 'lucide-react'

/** 客房空间页：房型列表（空间美学语言） + 客房设施 */
export default function RoomsContent() {
  const locale = useLocale()
  const data = rooms(locale)

  return (
    <div>
      <PageHero
        image="/images/rooms/hidden-retreat.svg"
        eyebrow={data.intro.eyebrow}
        title={data.intro.title}
        subtitle={data.intro.text}
      />

      {/* 房型列表：交替布局 */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux space-y-24 md:space-y-36">
          {data.rooms.map((r, i) => {
            const flip = i % 2 === 1
            return (
              <article key={r.id} className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
                <div className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
                  <FadeIn>
                    <ParallaxImage src={r.image} alt={r.name} className="aspect-[4/3]" />
                  </FadeIn>
                </div>
                <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
                  <FadeIn>
                    <p className="eyebrow text-stone">{r.nameLatin}</p>
                    <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">{r.name}</h2>
                    <div className="hairline my-6 w-12 bg-ink/25" />
                    <p className="font-display text-lg leading-relaxed text-ink/80">{r.tagline}</p>
                    <p className="mt-5 text-[14.5px] leading-[1.95] text-stone">{r.description}</p>

                    <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                      <div>
                        <dt className="text-[10px] tracking-[0.2em] uppercase text-stone-soft">{locale === 'zh' ? '面积' : 'Size'}</dt>
                        <dd className="mt-1.5 text-[14px] text-ink">{r.size}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] tracking-[0.2em] uppercase text-stone-soft">{locale === 'zh' ? '景观' : 'View'}</dt>
                        <dd className="mt-1.5 text-[14px] text-ink">{r.view}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] tracking-[0.2em] uppercase text-stone-soft">{locale === 'zh' ? '床型' : 'Bed'}</dt>
                        <dd className="mt-1.5 text-[14px] text-ink">{r.bed}</dd>
                      </div>
                    </dl>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {r.notes.map((n) => (
                        <li
                          key={n}
                          className="rounded-full border border-line px-3.5 py-1.5 text-[11.5px] text-ink/75"
                        >
                          {n}
                        </li>
                      ))}
                    </ul>
                  </FadeIn>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* 客房设施 */}
      <section className="bg-paper-warm py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading
            eyebrow={locale === 'zh' ? 'AMENITIES · 客房设施' : 'AMENITIES'}
            title={locale === 'zh' ? '每一处细节，为安睡而生' : 'Every detail, for a good sleep'}
          />
          <StaggerGroup className="mt-14 grid grid-cols-2 gap-6 md:mt-20 md:grid-cols-3">
            {data.amenities.map((a) => (
              <StaggerItem key={a}>
                <div className="flex items-center gap-4 bg-paper px-6 py-5">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-sage/50 text-sage-deep">
                    <Check className="size-3.5" strokeWidth={2} />
                  </span>
                  <p className="text-[13.5px] text-ink/85">{a}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <FadeIn className="mt-14 text-center">
            <ButtonLink href={localizePath('/experience', locale)} variant="ghost">
              {locale === 'zh' ? '了解入住体验' : 'Discover the stay'}
            </ButtonLink>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
