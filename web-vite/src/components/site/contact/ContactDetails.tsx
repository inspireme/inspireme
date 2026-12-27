import { Camera, Briefcase, CirclePlay, Mail, MessageCircle, MapPin } from "lucide-react";
import Image from "next/image";
import type { MediaItem } from "@/lib/data/media";
import { siteConfig } from "@/lib/site-config";

const socials = [
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: Camera },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: Briefcase },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: CirclePlay },
].filter((social) => social.href);

export default function ContactDetails({ mediaItems }: { mediaItems: MediaItem[] | null }) {
  return (
    <aside className="flex flex-col gap-6 lg:col-span-5">
      <div className="rounded-md border border-border bg-background p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Direct Channels</p>
        <h2 className="[font-family:var(--font-display),Georgia,serif] mt-2 text-[28px] font-medium leading-9">Reach Out Directly</h2>
        <div className="mt-6 flex flex-col gap-4">
          {/* TODO: replace placeholder email */}
          <a href="mailto:hello@inspiremecoaching.com" className="flex items-center gap-3 text-base hover:text-primary">
            <Mail className="size-5 text-foreground/60" /> hello@inspiremecoaching.com
          </a>
          {siteConfig.whatsapp && (
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-base hover:text-primary">
              <MessageCircle className="size-5 text-foreground/60" /> Message on WhatsApp
            </a>
          )}
          <p className="flex items-center gap-3 text-base text-foreground/60">
            <MapPin className="size-5" /> Dubai, United Arab Emirates
          </p>
        </div>
        {socials.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-border/40 pt-5">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-sm border border-border px-3 py-2"><Icon className="size-5" /></a>
            ))}
          </div>
        )}
      </div>

      {mediaItems && (
        <div className="rounded-md border border-border bg-background p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Interviews &amp; Podcasts</p>
          <h2 className="[font-family:var(--font-display),Georgia,serif] mt-2 text-[28px] font-medium leading-9">Media</h2>
          {mediaItems.length === 0 && (
            <p className="mt-4 text-base leading-[26px] text-foreground/60">
              Nothing has been published yet. For an interview or podcast request, please get in touch.
            </p>
          )}
          <div className="mt-6 flex flex-col gap-3 empty:hidden">
            {mediaItems.map((item) => {
              const content = (
                <>
                  {item.thumbnail_url && <Image src={item.thumbnail_url} alt="" width={640} height={360} unoptimized loading="lazy" className="mb-3 aspect-video w-full rounded-sm object-cover" />}
                  <span className="block text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{item.type}</span>
                  <span className="mt-1 block text-sm font-semibold">{item.title}</span>
                </>
              );
              return item.url ? (
                <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-border/60 p-4 hover:border-foreground">{content}</a>
              ) : (
                <div key={item.id} className="rounded-sm border border-border/60 p-4">{content}</div>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
