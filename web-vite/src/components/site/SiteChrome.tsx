"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useNavigationType } from "react-router-dom";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import ScrollProgress from "@/components/motion/ScrollProgress";
import ScrollToTop from "@/components/motion/ScrollToTop";
import MobileCta from "@/components/motion/MobileCta";
import { siteConfig } from "@/lib/site-config";

const pages: Record<string, { title: string; description?: string }> = {
  "/": { title: "Human Potential Coach, Public Speaker, Endurance Runner" },
  "/story": { title: "My Story & Mission", description: "The personal journey, mission, vision and values behind Inspire Me Coaching Community." },
  "/coaching": { title: "Coaching", description: "Unleash Your Potential: a 90-day 1:1 coaching programme with four sessions per month, reflection, journaling and check-ins." },
  "/speaking": { title: "Public Speaking", description: "Practical talks about discipline, courage, resilience, growth and meaningful achievement. See the topics and send a speaking enquiry." },
  "/achievements": { title: "Achievements", description: "Endurance milestones and the lessons behind them, including a self-supported 100 km run in Dubai, and future goals." },
  "/blog": { title: "Blog" },
  "/contact": { title: "Media & Contact", description: "Send a coaching or speaking enquiry, or find interviews, podcasts and contact details." },
  "/privacy": { title: "Privacy Policy" },
};

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const navigationType = useNavigationType();

  // A new page opens at the top. Back and forward keep the browser's own position.
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
    // Only a page change matters here, not how the address was reached.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const title = pages[pathname]?.title ?? (pathname.startsWith("/blog/") ? "Article" : siteConfig.name);
    document.title = isAdminRoute ? `Admin | ${siteConfig.name}` : `${title} | ${siteConfig.name}`;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", pages[pathname]?.description ?? siteConfig.description);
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
