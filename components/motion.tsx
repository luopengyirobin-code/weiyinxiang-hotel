'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Picture from '@/components/Picture'

/** 全局动效缓动：高级、克制、有呼吸感 */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* ---------------- 淡入上移（滚动出现） ---------------- */

export function FadeIn({
  children,
  delay = 0,
  y = 26,
  duration = 1.1,
  once = true,
  className,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  duration?: number
  once?: boolean
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-64px' }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/* ---------------- 列表交错出现 ---------------- */

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.05 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
}

export function StaggerGroup({
  children,
  className,
  once = true,
}: {
  children: React.ReactNode
  className?: string
  once?: boolean
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-64px' }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  )
}

/* ---------------- 图片视差 ---------------- */

export function ParallaxImage({
  src,
  alt,
  className,
  strength = 8,
  priority = false,
}: {
  src: string
  alt: string
  /** 外层容器 className，建议带 aspect-ratio 或固定高度 */
  className?: string
  /** 视差位移百分比（8 = 8%），数值越大越明显 */
  strength?: number
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0">
        <Picture src={src} alt={alt} priority={priority} />
      </motion.div>
    </div>
  )
}

/* ---------------- 滚动透明度渐隐 ---------------- */

export function ScrollFade({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.6], [0, -40])

  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  )
}
