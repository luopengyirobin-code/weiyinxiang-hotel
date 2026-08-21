'use client'

import Image from 'next/image'
import { BASE_PATH } from '@/lib/site-config'

/**
 * 统一图片组件。
 * 当前图片为本地占位 SVG，未来替换为真实摄影时：把同名文件换成 JPG/WebP 即可，
 * 如需开启 next/image 优化，去掉下方 unoptimized。
 * 注意：fill 模式下，调用方需保证父级元素为 position: relative。
 *
 * 说明：静态导出下 next/image 不会自动给 src 加 basePath，
 * 这里手动补齐（GitHub Pages 部署在 /<仓库名>/ 子路径）。
 */
export default function Picture({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = '100vw',
  priority = false,
  kenburns = false,
  imgClassName = '',
}: {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  sizes?: string
  priority?: boolean
  /** 缓慢缩放（Ken Burns），用于 Hero 等沉浸场景 */
  kenburns?: boolean
  imgClassName?: string
}) {
  const resolvedSrc =
    src.startsWith(BASE_PATH) || src.startsWith('http') || src.startsWith('data:')
      ? src
      : `${BASE_PATH}${src}`

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      unoptimized
      draggable={false}
      className={`object-cover ${kenburns ? 'animate-kenburns' : ''} ${imgClassName}`}
    />
  )
}
