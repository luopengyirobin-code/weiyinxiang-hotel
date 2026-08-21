import { roomsMetadata } from '@/lib/seo'
import RoomsContent from '@/components/pages/RoomsContent'

export const generateMetadata = roomsMetadata

/** 客房空间 */
export default function RoomsPage() {
  return <RoomsContent />
}
