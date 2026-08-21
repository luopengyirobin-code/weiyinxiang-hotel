'use client'

import { useLocale } from '@/components/LocaleProvider'
import { experiences } from '@/lib/content'
import { localizePath } from '@/lib/i18n'
import { FadeIn, ParallaxImage, StaggerGroup, StaggerItem } from '@/components/motion'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { ButtonLink } from '@/components/Buttons'

/** 入住体验页：一日生活节奏（晨 / 午 / 夜 / 服务 / 空间） */
export default function ExperienceContent() {
  const locale = useLocale()
  const data = experiences(locale)

  return (
    <div>
      <PageHero
        image="/images/experience/lobby.svg"
        eyebrow={data.intro.eyebrow}
        title={data.intro.title}
        subtitle={data.intro.text}
      />

      {/* 一日节奏 */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux">
          <StaggerGroup className="space-y-20 md:space-y-28">
            {data.items.map((it, i) => {
              const flip = i % 2 === 1
              return (
                <StaggerItem key={it.id}>
                  <article className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
                    <div className={`md:col-span-6 ${flip ? 'md:order-2' : ''}`}>
                      <FadeIn>
                        <ParallaxImage src={it.image} alt={it.title} className="aspect-[4/3]" />
                      </FadeIn>
                    </div>
                    <div className={`md:col-span-6 ${flip ? 'md:order-1' : ''}`}>
                      <p className="eyebrow text-stone">{it.eyebrow}</p>
                      <h2 className="mt-4 font-display text-3xl text-ink md:text-4xl">{it.title}</h2>
                      <div className="hairline my-6 w-12 bg-ink/25" />
                      <p className="max-w-lg text-[15px] leading-[2] text-stone">{it.text}</p>
                    </div>
                  </article>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* CTA 结语 */}
      <section className="bg-paper-warm py-24 text-center md:py-32">
        <div className="container-lux">
          <SectionHeading
            eyebrow={locale === 'zh' ? 'BEYOND · 更多' : 'BEYOND'}
            title={locale === 'zh' ? '走出酒店，走进义乌' : 'Step outside, into Yiwu'}
            text={locale === 'zh'
              ? '城市微度假的完整拼图，还需要一段走在街头的下午。'
              : 'A complete city micro-escape needs an afternoon on the streets.'}
          />
          <FadeIn delay={0.2}>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={localizePath('/explore', locale)}>
                {locale === 'zh' ? '探索义乌' : 'Explore Yiwu'}
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
