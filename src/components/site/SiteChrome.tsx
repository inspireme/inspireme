"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import ScrollProgress from "@/components/motion/ScrollProgress";
import ScrollToTop from "@/components/motion/ScrollToTop";
import MobileCta from "@/components/motion/MobileCta";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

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
