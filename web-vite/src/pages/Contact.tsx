import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ContactDetails from '@/components/site/contact/ContactDetails'
import ContactForms from '@/components/site/contact/ContactForms'
import { getMediaItems, type MediaItem } from '@/lib/data/media'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const program = searchParams.get('program') ?? undefined
  const [mediaItems, setMediaItems] = useState<MediaItem[] | null>(null)

  useEffect(() => {
    let active = true
    void getMediaItems().then((items) => {
      if (active) setMediaItems(items)
    })
    return () => { active = false }
  }, [])

  return <>
    <header className="border-b border-border/40 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6"><div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Media &amp; Contact</p>
        <h1 className="mt-4 font-display text-[32px] font-medium leading-[38px] md:text-[56px] md:leading-[64px]">Start a conversation, invite a talk, or listen in.</h1>
        <p className="mt-4 text-lg leading-7 text-foreground/60">Explore recent interviews and podcasts, connect on social channels, or send a direct message. Enquiries are answered within 24 hours.</p>
      </div></div>
    </header>
    <section className="bg-[#EAE5DA]/40 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-6 lg:grid-cols-12">
        <ContactDetails mediaItems={mediaItems ?? []} />
        <ContactForms program={program} />
      </div>
    </section>
  </>
}
