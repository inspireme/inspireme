import { useSearchParams } from 'react-router-dom'
import JsonLd from '@/components/seo/JsonLd'
import CoachingHeader from '@/components/site/coaching/CoachingHeader'
import CoachingProgramme from '@/components/site/coaching/CoachingProgramme'
import EnquirySection from '@/components/site/contact/EnquirySection'
import { siteConfig } from '@/lib/site-config'

export default function Coaching() {
  const [searchParams] = useSearchParams()

  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Unleash Your Potential: 90-day 1:1 coaching',
      description: 'A 90-day one-to-one coaching programme with four sessions per month, reflection exercises, journaling and check-ins.',
      provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
    }} />
    <CoachingHeader />
    <CoachingProgramme />
    <EnquirySection
      type="consultation"
      title="Start with an honest conversation."
      text="Tell me what you want to work on. Your first step is a free 15-minute consultation, with no obligation."
      program={searchParams.get('program') ?? undefined}
    />
  </>
}
