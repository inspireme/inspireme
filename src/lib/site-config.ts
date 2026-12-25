const fallbackUrl = "https://inspiremecc.vercel.app";

// TODO: Replace the Open Graph image with the final branded 1200 x 630 asset.
const ogImage = "/images/og-default.jpg";

// TODO: Replace placeholder social URLs and the Twitter handle with official profiles.
const socials = {
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  youtube: "https://youtube.com/",
};

export const siteConfig = {
  name: "Inspire Me Coaching Community",
  shortName: "Inspire Me",
  description:
    "Your potential is greater than your current limitations. Human Potential Coach, Public Speaker and Endurance Runner.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/+$/, ""),
  ogImage,
  twitterHandle: "@TODO",
  // TODO: Confirm the public contact details before launch.
  email: "hello@inspiremecoaching.com",
  whatsapp: "https://wa.me/",
  socials,
} as const;
