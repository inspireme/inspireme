import type { Metadata } from "next";
import StoryHero from "../../components/site/story/StoryHero";
import StoryArc from "../../components/site/story/StoryArc";
import MissionValues from "../../components/site/story/MissionValues";

export const metadata: Metadata = {
  title: "My Story & Mission",
  description:
    "Discover the journey and mission behind Inspire Me Coaching Community and its practical approach to personal growth.",
};

export default function StoryPage() {
  return (
    <>
      <StoryHero />
      <StoryArc />
      <MissionValues />
    </>
  );
}
