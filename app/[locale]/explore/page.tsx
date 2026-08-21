import { exploreMetadata } from '@/lib/seo'
import ExploreContent from '@/components/pages/ExploreContent'

export const generateMetadata = exploreMetadata

/** 城市探索 */
export default function ExplorePage() {
  return <ExploreContent />
}
