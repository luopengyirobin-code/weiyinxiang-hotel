import { hotelMetadata } from '@/lib/seo'
import HotelContent from '@/components/pages/HotelContent'

export const generateMetadata = hotelMetadata

/** 酒店：品牌故事 / 设计理念 / 服务理念 */
export default function HotelPage() {
  return <HotelContent />
}
