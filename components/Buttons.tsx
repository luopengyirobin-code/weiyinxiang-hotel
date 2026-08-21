'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

/** 主按钮链接：实底墨色 / 描边两种样式，克制的箭头位移 */
export function ButtonLink({
  href,
  children,
  variant = 'solid',
  className = '',
}: {
  href: string
  children: React.ReactNode
  variant?: 'solid' | 'ghost'
  className?: string
}) {
  const base =
    'group inline-flex items-center gap-2.5 px-7 py-3.5 text-[13px] tracking-[0.18em] uppercase transition-colors duration-500'
  const styles =
    variant === 'solid'
      ? 'bg-ink text-bone hover:bg-ink-soft'
      : 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-bone'
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
    </Link>
  )
}

/** 带下划线动画的文本链接 */
export function TextLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`link-line inline-flex items-center gap-2 text-[13px] tracking-[0.16em] uppercase ${className}`}
    >
      {children}
    </Link>
  )
}
