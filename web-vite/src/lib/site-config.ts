// Production builds always have VITE_SITE_URL: build-env.ts checks it.
const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin

// The site hides every link that is empty. Fill in only real addresses.
const links: Record<'whatsapp' | 'instagram' | 'linkedin' | 'youtube', string> = {
  whatsapp: '',
  instagram: '',
  linkedin: '',
  youtube: '',
}

export const siteConfig = {
  name: 'Inspire Me Coaching Community',
  shortName: 'Inspire Me',
  description:
    'Your potential is greater than your current limitations. Human Potential Coach, Public Speaker and Endurance Runner.',
  url: siteUrl.replace(/\/+$/, ''),
  ogImage: '/images/og-default.jpg',
  email: 'hello@inspiremecoaching.com',
  whatsapp: links.whatsapp,
  socials: {
    instagram: links.instagram,
    linkedin: links.linkedin,
    youtube: links.youtube,
  },
} as const
