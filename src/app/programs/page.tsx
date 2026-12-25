import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";
import ProgramsHeader from "../../components/site/programs/ProgramsHeader";
import ProgramsGrid from "../../components/site/programs/ProgramsGrid";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore Human Potential Coaching, 1-1 Public Speaking, Running Training, and Mindset Coaching.",
};

const services = [
  {
    name: "Human Potential Coaching",
    description:
      "A structured 3-month one-on-one partnership with focused sessions, guided reflection, journaling prompts, and accountability check-ins.",
  },
  {
    name: "1-1 Public Speaking",
    description:
      "Individual coaching for confident, authentic speaking, covering message structure, vocal presence, stage composure, and grounded delivery.",
  },
  {
    name: "Running Training",
    description:
      "Practical endurance guidance covering aerobic base building, pacing, heat adaptation, and mental steadiness for long-distance goals.",
  },
  {
    name: "Mindset Coaching",
    description:
      "Focused work on limiting beliefs and practical mental habits for resilience and lasting clarity.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": services.map((service) => ({
            "@type": "Service",
            name: service.name,
            description: service.description,
            provider: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
            },
          })),
        }}
      />
      <ProgramsHeader />
      <ProgramsGrid />
    </>
  );
}
