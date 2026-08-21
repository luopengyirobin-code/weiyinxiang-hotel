import { homeMetadata } from '@/lib/seo'
import HomeContent from '@/components/pages/HomeContent'

export const generateMetadata = homeMetadata

/** 首页：Escape City 城市逃离 */
export default function HomePage() {
  return <HomeContent />
}
