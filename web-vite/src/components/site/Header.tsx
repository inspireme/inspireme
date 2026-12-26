"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "My Story", href: "/story" },
  { label: "Programs", href: "/programs" },
  { label: "Achievements", href: "/achievements" },
  { label: "Blog", href: "/blog" },
  { label: "Media & Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isHome = pathname === "/";
  const hasBackdrop = !isHome || isScrolled || menuOpen;

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 40);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color,backdrop-filter] duration-300 ${
      hasBackdrop ? "border-border/70 bg-background/95 text-foreground backdrop-blur-md" : "border-transparent bg-transparent text-background"
    }`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${isScrolled && isHome ? "h-16" : "h-20"}`}>
        <Link
          href="/"
          className="flex max-w-56 items-center gap-3 [font-family:var(--font-display),Georgia,serif] text-base font-bold leading-tight sm:max-w-none sm:text-lg"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/inspire-me-mark.png"
            alt=""
            width={isScrolled && isHome ? 40 : 48}
            height={isScrolled && isHome ? 40 : 48}
            className="shrink-0 rounded-sm bg-white object-contain"
          />
          <span>Inspire Me Coaching Community</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b-2 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "border-primary text-primary"
                  : "border-transparent text-inherit hover:border-primary/60 hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact#consultation"
          className="hidden rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 xl:block"
        >
          Book a 15-Minute Free Consultation
        </Link>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-current text-inherit lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-border bg-background px-4 pb-5 pt-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-border/60 py-3 text-base font-medium ${
                  isActive(item.href) ? "text-primary" : "text-foreground"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact#consultation"
              className="mt-4 rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
              onClick={() => setMenuOpen(false)}
            >
              Book a 15-Minute Free Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
