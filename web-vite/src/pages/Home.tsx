import JsonLd from '@/components/seo/JsonLd'
import FeaturedAchievement from '@/components/site/FeaturedAchievement'
import FinalCTA from '@/components/site/FinalCTA'
import Hero from '@/components/site/Hero'
import Introduction from '@/components/site/Introduction'
import Philosophy from '@/components/site/Philosophy'
import StoryTeaser from '@/components/site/StoryTeaser'
import ThreePillars from '@/components/site/ThreePillars'
import { siteConfig } from '@/lib/site-config'

const socialLinks = Object.values(siteConfig.socials).filter(Boolean)

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: siteConfig.name,
          jobTitle: 'Human Potential Coach, Public Speaker, Endurance Runner',
          url: siteConfig.url,
          sameAs: socialLinks.length > 0 ? socialLinks : undefined,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteConfig.name,
          url: siteConfig.url,
        }}
      />
      <Hero />
      <Introduction />
      <ThreePillars />
      <StoryTeaser />
      <FeaturedAchievement />
      <Philosophy />
      <FinalCTA />
    </>
  )
}
