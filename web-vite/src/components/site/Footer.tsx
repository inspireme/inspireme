import Link from "next/link";
import Image from "next/image";
import { Briefcase, Camera, CirclePlay } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "My Story", href: "/story" },
  { label: "Programs", href: "/programs" },
  { label: "Achievements", href: "/achievements" },
  { label: "Blog", href: "/blog" },
  { label: "Media & Contact", href: "/contact" },
];

const programs = [
  "Human Potential Coaching",
  "1-1 Public Speaking",
  "Running Training",
  "Mindset Coaching",
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link
            href="/"
            className="flex items-center gap-3 [font-family:var(--font-display),Georgia,serif] text-xl font-bold"
          >
            <Image
              src="/inspire-me-mark.png"
              alt=""
              width={48}
              height={48}
              loading="lazy"
              className="shrink-0 rounded-sm bg-white object-contain"
            />
            <span>Inspire Me Coaching Community</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-background/80">
            Your potential is greater than your current limitations.
          </p>
        </div>

        <div>
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-lg font-bold">Quick Links</h2>
          <nav className="mt-4 flex flex-col gap-2" aria-label="Footer navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-background/80 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-lg font-bold">Programs</h2>
          <nav className="mt-4 flex flex-col gap-2" aria-label="Programs">
            {programs.map((program) => (
              <Link
                key={program}
                href="/programs"
                className="text-sm text-background/80 transition-colors hover:text-primary"
              >
                {program}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="[font-family:var(--font-display),Georgia,serif] text-lg font-bold">Contact</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm text-background/80">
            {/* TODO: replace with the real email address */}
            <a
              href="mailto:hello@inspiremecoaching.com"
              className="transition-colors hover:text-primary"
            >
              hello@inspiremecoaching.com
            </a>
            {/* TODO: replace with the real WhatsApp number */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              WhatsApp
            </a>
          </div>

          <div className="mt-5 flex items-center gap-3">
            {/* TODO: replace with the real Instagram URL */}
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-background/80 transition-colors hover:text-primary"
            >
              <Camera className="size-5" />
            </a>
            {/* TODO: replace with the real LinkedIn URL */}
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-background/80 transition-colors hover:text-primary"
            >
              <Briefcase className="size-5" />
            </a>
            {/* TODO: replace with the real YouTube URL */}
            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-background/80 transition-colors hover:text-primary"
            >
              <CirclePlay className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-background/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-background/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Inspire Me Coaching Community. All rights reserved.</p>
          <Link href="/privacy" className="transition-colors hover:text-primary">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
