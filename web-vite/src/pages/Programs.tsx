import JsonLd from '@/components/seo/JsonLd'
import ProgramsGrid from '@/components/site/programs/ProgramsGrid'
import ProgramsHeader from '@/components/site/programs/ProgramsHeader'
import { siteConfig } from '@/lib/site-config'

const services = [
  {
    name: 'Human Potential Coaching',
    description: 'A structured 3-month one-on-one partnership with focused sessions, guided reflection, journaling prompts, and accountability check-ins.',
  },
  {
    name: '1-1 Public Speaking',
    description: 'Individual coaching for confident, authentic speaking, covering message structure, vocal presence, stage composure, and grounded delivery.',
  },
  {
    name: 'Running Training',
    description: 'Practical endurance guidance covering aerobic base building, pacing, heat adaptation, and mental steadiness for long-distance goals.',
  },
  {
    name: 'Mindset Coaching',
    description: 'Focused work on limiting beliefs and practical mental habits for resilience and lasting clarity.',
  },
]

export default function Programs() {
  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': services.map((service) => ({
        '@type': 'Service',
        ...service,
        provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
      })),
    }} />
    <ProgramsHeader />
    <ProgramsGrid />
  </>
}
