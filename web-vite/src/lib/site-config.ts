const fallbackUrl = 'https://inspiremecc.vercel.app'

export const siteConfig = {
  name: 'Inspire Me Coaching Community',
  shortName: 'Inspire Me',
  description:
    'Your potential is greater than your current limitations. Human Potential Coach, Public Speaker and Endurance Runner.',
  url: (import.meta.env.VITE_SITE_URL || fallbackUrl).replace(/\/+$/, ''),
  ogImage: '/images/og-default.jpg',
  twitterHandle: '@TODO',
  email: 'hello@inspiremecoaching.com',
  whatsapp: 'https://wa.me/',
  socials: {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    youtube: 'https://youtube.com/',
  },
} as const
