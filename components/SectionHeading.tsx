'use client'

import { FadeIn } from '@/components/motion'

/**
 * 章节标题：眉标 + 大标题 + 说明文字。
 * 克制排版，标题支持换行（\n）。
 */
export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'center',
  dark = false,
  className = '',
}: {
  eyebrow?: string
  title: string
  text?: string
  align?: 'center' | 'left'
  dark?: boolean
  className?: string
}) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <FadeIn>
          <p className={`eyebrow ${dark ? 'text-bone/70' : 'text-stone'}`}>{eyebrow}</p>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2
          className={`mt-4 max-w-3xl whitespace-pre-line text-3xl leading-snug md:text-[2.6rem] md:leading-snug ${
            dark ? 'text-bone' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </FadeIn>
      {text && (
        <FadeIn delay={0.2}>
          <p
            className={`mt-5 max-w-2xl text-[15px] leading-relaxed md:text-base ${
              dark ? 'text-bone/75' : 'text-stone'
            }`}
          >
            {text}
          </p>
        </FadeIn>
      )}
    </div>
  )
}
