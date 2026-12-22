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
