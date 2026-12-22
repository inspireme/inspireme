"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) return children;

  return (
    <>
      <Header />
      <main className="min-h-screen flex-1">{children}</main>
      <Footer />
    </>
  );
}
