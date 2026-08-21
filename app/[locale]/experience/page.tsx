import { experienceMetadata } from '@/lib/seo'
import ExperienceContent from '@/components/pages/ExperienceContent'

export const generateMetadata = experienceMetadata

/** 入住体验 */
export default function ExperiencePage() {
  return <ExperienceContent />
}
