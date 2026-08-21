'use client'

import { motion } from 'framer-motion'
import { EASE } from '@/components/motion'

/** 首页 Hero 底部滚动提示：一条缓慢呼吸的竖线 + 文字 */
export default function ScrollHint({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 1.2 }}
      className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-bone/60"
    >
      <div className="mx-auto h-12 w-px bg-gradient-to-b from-bone/70 to-transparent animate-breathe" />
      <p className="mt-3 text-[9px] tracking-[0.4em] uppercase">{label}</p>
    </motion.div>
  )
}
