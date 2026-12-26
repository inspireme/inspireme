"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import ScrollProgress from "@/components/motion/ScrollProgress";
import ScrollToTop from "@/components/motion/ScrollToTop";
import MobileCta from "@/components/motion/MobileCta";
import { siteConfig } from "@/lib/site-config";

const pageTitles: Record<string, string> = {
  "/": siteConfig.name,
  "/story": "My Story & Mission",
  "/programs": "Programs",
  "/achievements": "Achievements",
  "/blog": "Blog",
  "/contact": "Media & Contact",
  "/privacy": "Privacy Policy",
};

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    const title = pageTitles[pathname] ?? (pathname.startsWith("/blog/") ? "Article" : siteConfig.name);
    document.title = isAdminRoute ? `Admin | ${siteConfig.name}` : `${title} | ${siteConfig.name}`;
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.append(robots);
    }
    robots.content = isAdminRoute ? "noindex, nofollow" : "index, follow";
  }, [isAdminRoute, pathname]);

  if (isAdminRoute) return children;

  return (
    <>
      <ScrollProgress />
      <Header />
      <main className={`min-h-screen flex-1 ${pathname === "/" ? "" : "pt-20"}`}>{children}</main>
      <Footer />
      <ScrollToTop />
      <MobileCta />
    </>
  );
}
