import { Camera, Briefcase, CirclePlay, Mail, MessageCircle, MapPin } from "lucide-react";

export default function ContactDetails() {
  return (
    <aside className="flex flex-col gap-6 lg:col-span-5">
      <div className="rounded-md border border-border bg-background p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Direct Channels</p>
        <h2 className="[font-family:var(--font-playfair),Georgia,serif] mt-2 text-[28px] font-medium leading-9">Reach Out Directly</h2>
        <div className="mt-6 flex flex-col gap-4">
          {/* TODO: replace placeholder email */}
          <a href="mailto:hello@inspiremecoaching.com" className="flex items-center gap-3 text-base hover:text-primary">
            <Mail className="size-5 text-foreground/60" /> hello@inspiremecoaching.com
          </a>
          {/* TODO: replace placeholder WhatsApp number */}
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-base hover:text-primary">
            <MessageCircle className="size-5 text-foreground/60" /> Message on WhatsApp
          </a>
          <p className="flex items-center gap-3 text-base text-foreground/60">
            <MapPin className="size-5" /> Dubai, United Arab Emirates
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-border/40 pt-5">
          {/* TODO: replace placeholder social URLs */}
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-sm border border-border px-3 py-2"><Camera className="size-5" /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-sm border border-border px-3 py-2"><Briefcase className="size-5" /></a>
          <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-sm border border-border px-3 py-2"><CirclePlay className="size-5" /></a>
        </div>
      </div>

      <div className="rounded-md border border-border bg-background p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Interviews &amp; Podcasts</p>
        <h2 className="[font-family:var(--font-playfair),Georgia,serif] mt-2 text-[28px] font-medium leading-9">Featured Media</h2>
        <div className="mt-6 flex flex-col gap-3">
          {/* TODO: replace placeholder media links */}
          {[
            ["Podcast · 42 min", "Endurance & The Quiet Mind"],
            ["Keynote Video · 18 min", "Unleash Your Potential — Dubai Forum"],
            ["Feature Interview", "Inside the 100 km Self-Supported Dubai Run"],
          ].map(([meta, title]) => (
            <a key={title} href="#" className="rounded-sm border border-border/60 p-4 hover:border-foreground">
              <span className="block text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">{meta}</span>
              <span className="mt-1 block text-sm font-semibold">{title}</span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
