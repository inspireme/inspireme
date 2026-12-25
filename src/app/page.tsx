import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import Hero from "../components/site/Hero";
import Introduction from "../components/site/Introduction";
import ThreePillars from "../components/site/ThreePillars";
import StoryTeaser from "../components/site/StoryTeaser";
import FeaturedAchievement from "../components/site/FeaturedAchievement";
import Philosophy from "../components/site/Philosophy";
import FinalCTA from "../components/site/FinalCTA";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          // TODO: Replace the brand placeholder with the coach's verified public name.
          name: siteConfig.name,
          jobTitle: "Human Potential Coach, Public Speaker, Endurance Runner",
          url: siteConfig.url,
          sameAs: Object.values(siteConfig.socials),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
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
  );
}
