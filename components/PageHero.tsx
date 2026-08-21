'use client'

import Picture from '@/components/Picture'
import { FadeIn } from '@/components/motion'

/**
 * 子页面 Hero：全幅沉浸图片 + 眉标 + 标题 + 副标题。
 * 图片带 Ken Burns 缓慢缩放，画面克制。
 */
export default function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
}: {
  image: string
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return (
    <section className="relative h-[74vh] min-h-[520px] w-full overflow-hidden">
      <Picture src={image} alt={title} fill priority kenburns />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/25 to-ink/75" aria-hidden />
      <div className="container-lux relative z-10 flex h-full flex-col items-start justify-end pb-16 pt-36 text-bone">
        <FadeIn>
          <p className="eyebrow text-bone/75">{eyebrow}</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="text-shadow-soft mt-4 text-4xl leading-tight md:text-6xl md:leading-tight">{title}</h1>
        </FadeIn>
        {subtitle && (
          <FadeIn delay={0.22}>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-bone/80 md:text-base">
              {subtitle}
            </p>
          </FadeIn>
        )}
        <div className="hairline mt-8 w-16 bg-bone/40" aria-hidden />
      </div>
    </section>
  )
}
