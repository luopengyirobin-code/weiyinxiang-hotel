'use client'

import { motion } from 'framer-motion'
import { useLocale } from '@/components/LocaleProvider'
import { brand, experiences, manifesto, philosophy, rooms, explore } from '@/lib/content'
import { localizePath } from '@/lib/i18n'
import { FadeIn, ParallaxImage, StaggerGroup, StaggerItem, EASE } from '@/components/motion'
import Picture from '@/components/Picture'
import SectionHeading from '@/components/SectionHeading'
import ScrollHint from '@/components/ScrollHint'
import { ButtonLink, TextLink } from '@/components/Buttons'

/** 首页 —— Escape City 叙事 */
export default function HomeContent() {
  const locale = useLocale()
  const b = brand(locale)
  const man = manifesto(locale)
  const phi = philosophy(locale)
  const roomData = rooms(locale)
  const expData = experiences(locale)
  const exp = explore(locale)
  const featuredRooms = roomData.rooms.slice(0, 2)
  const expPair = expData.items.slice(0, 2)

  return (
    <div>
      {/* ------- 第一章 · 城市逃离 Hero ------- */}
      <section className="relative flex h-svh min-h-[640px] w-full items-end overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          <Picture src="/images/hero-main.svg" alt={`${b.name} ${b.cityLabel}`} fill priority kenburns />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/45" aria-hidden />
        <div className="container-lux relative z-10 pb-24 pt-44 text-bone">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: EASE }}
          >
            <p className="eyebrow text-bone/70">{b.cityLabel}</p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1.2, ease: EASE }}
            className="text-shadow-soft mt-6 font-display text-[17vw] leading-none tracking-[0.06em] md:text-[10rem]"
          >
            {b.name}
            <span className="mt-4 block text-[11px] tracking-[0.55em] md:text-sm">{b.nameLatin}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: EASE }}
            className="text-shadow-soft mt-7 font-display text-xl tracking-[0.12em] md:text-2xl"
          >
            {b.tagline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: EASE }}
            className="mt-4 max-w-md text-[14px] leading-relaxed text-bone/70"
          >
            {b.slogan}
          </motion.p>
        </div>
        <ScrollHint label={locale === 'zh' ? '向下 · 探索' : 'Scroll'} />
      </section>

      {/* ------- 品牌宣言 ------- */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-lux">
          <div className="max-w-4xl">
            <FadeIn>
              <p className="eyebrow text-stone">{man.eyebrow}</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-6 whitespace-pre-line font-display text-3xl leading-snug text-ink md:text-5xl md:leading-snug">
                {man.title}
              </h2>
            </FadeIn>
            <FadeIn delay={0.22}>
              <p className="mt-8 max-w-2xl text-[15px] leading-[1.9] text-stone md:text-base">{man.body}</p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="mt-10">
                <TextLink href={localizePath('/hotel', locale)}>{locale === 'zh' ? '了解蔚印象' : 'About the hotel'}</TextLink>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ------- 空间美学 teaser ------- */}
      <section className="bg-paper-warm">
        <div className="container-lux py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <FadeIn className="order-2 md:order-1">
              <ParallaxImage
                src="/images/home-space.svg"
                alt={locale === 'zh' ? '空间美学 · 光影与木质' : 'Space & light'}
                className="aspect-[4/5]"
              />
            </FadeIn>
            <div className="order-1 md:order-2">
              <SectionHeading
                align="left"
                eyebrow={locale === 'zh' ? 'SPACE · 空间美学' : 'SPACE'}
                title={locale === 'zh' ? '让空间退后，\n让身心上前' : 'Let the space step back, \nlet the self step forward'}
                text={locale === 'zh'
                  ? '客房、大堂与公共空间，皆以光、木质、石材与植物构成。没有多余的装饰，只有恰好的安静。'
                  : 'Rooms, lobby and common spaces are composed of light, timber, stone and plants. No unnecessary ornament — only a fitting quiet.'}
              />
              <FadeIn delay={0.2}>
                <div className="mt-10">
                  <ButtonLink href={localizePath('/rooms', locale)}>
                    {locale === 'zh' ? '查看客房空间' : 'Explore rooms'}
                  </ButtonLink>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ------- 品牌理念 ------- */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow={phi.eyebrow} title={phi.title} />
          <StaggerGroup className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
            {phi.items.map((item) => (
              <StaggerItem key={item.num}>
                <div className="group">
                  <p className="font-display text-5xl text-sand transition-colors duration-700 group-hover:text-sage">{item.num}</p>
                  <div className="hairline my-6 w-12 bg-ink/25" />
                  <h3 className="text-lg tracking-wide text-ink">{item.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.9] text-stone">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ------- 房型 teaser ------- */}
      <section className="bg-paper-warm py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading
            eyebrow={locale === 'zh' ? 'ROOMS · 客房空间' : 'ROOMS'}
            title={locale === 'zh' ? '为睡眠而设计' : 'Designed for sleep'}
            text={locale === 'zh'
              ? '不以面积数字标榜，而以睡眠质量说话。'
              : 'We don\'t boast about square meters; we speak about the quality of sleep.'}
          />
          <StaggerGroup className="mt-14 grid gap-8 md:mt-20 md:grid-cols-2">
            {featuredRooms.map((r) => (
              <StaggerItem key={r.id}>
                <article className="group relative overflow-hidden bg-paper">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Picture
                      src={r.image}
                      alt={r.name}
                      fill
                      imgClassName="transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-6">
                    <div>
                      <p className="text-[10px] tracking-[0.3em] text-stone">{r.nameLatin}</p>
                      <h3 className="mt-2 font-display text-2xl text-ink">{r.name}</h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-stone">{r.tagline}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[12px] text-stone">{r.size}</p>
                      <p className="mt-1 text-[12px] text-stone">{r.view}</p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <FadeIn className="mt-12 text-center">
            <TextLink href={localizePath('/rooms', locale)}>{locale === 'zh' ? '查看全部房型' : 'View all rooms'}</TextLink>
          </FadeIn>
        </div>
      </section>

      {/* ------- 入住体验 teaser ------- */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-lux">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow={locale === 'zh' ? 'EXPERIENCE · 入住体验' : 'EXPERIENCE'}
                title={locale === 'zh' ? '住进一种\n生活节奏' : 'Live inside \na rhythm'}
                text={locale === 'zh'
                  ? '一顿不赶时间的早餐，一个被光照亮的午后。'
                  : 'An unhurried breakfast, a sunlit afternoon.'}
              />
              <StaggerGroup className="mt-10 grid gap-10">
                {expPair.map((it) => (
                  <StaggerItem key={it.id}>
                    <div className="flex items-start gap-6">
                      <div className="relative h-24 w-32 shrink-0 overflow-hidden md:h-28 md:w-40">
                        <Picture src={it.image} alt={it.title} fill />
                      </div>
                      <div>
                        <p className="eyebrow text-stone">{it.eyebrow}</p>
                        <h3 className="mt-2 font-display text-xl text-ink">{it.title}</h3>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-stone">{it.text}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
              <FadeIn delay={0.2}>
                <div className="mt-10">
                  <ButtonLink href={localizePath('/experience', locale)} variant="ghost">
                    {locale === 'zh' ? '完整入住体验' : 'The full stay'}
                  </ButtonLink>
                </div>
              </FadeIn>
            </div>
            <FadeIn>
              <ParallaxImage
                src="/images/experience/tea.svg"
                alt={locale === 'zh' ? '午后茶歇' : 'Afternoon tea'}
                className="aspect-[4/5]"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ------- 城市探索 teaser ------- */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <div className="absolute inset-0 opacity-40">
          <Picture src="/images/home-explore.svg" alt="" fill kenburns />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" aria-hidden />
        <div className="container-lux relative z-10 py-28 md:py-40">
          <div className="max-w-xl">
            <FadeIn>
              <p className="eyebrow text-bone/60">{exp.intro.eyebrow}</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-5 font-display text-3xl leading-snug md:text-5xl">{exp.intro.title}</h2>
            </FadeIn>
            <FadeIn delay={0.22}>
              <p className="mt-6 text-[15px] leading-[1.9] text-bone/75">{exp.intro.text}</p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="mt-10">
                <ButtonLink href={localizePath('/explore', locale)}>{locale === 'zh' ? '探索义乌' : 'Explore Yiwu'}</ButtonLink>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ------- 愿景结语 ------- */}
      <section className="bg-paper py-28 md:py-40">
        <div className="container-lux text-center">
          <FadeIn>
            <p className="font-display text-2xl leading-relaxed text-ink md:text-4xl md:leading-relaxed">
              「{b.slogan}」
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="eyebrow mt-10 text-stone">{b.name} · {b.nameLatin}</p>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
