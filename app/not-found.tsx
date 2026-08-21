import Link from 'next/link'

/** 全局 404 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-paper px-6 text-center">
      <p className="eyebrow text-stone">404</p>
      <h1 className="font-display text-4xl text-ink">这里没有房间</h1>
      <p className="max-w-sm text-[15px] text-stone">你寻找的页面不存在，或已被安静地移走。</p>
      <Link
        href="/"
        className="link-line mt-2 text-[13px] tracking-[0.2em] uppercase text-ink"
      >
        返回首页
      </Link>
    </div>
  )
}
