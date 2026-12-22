"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Settings,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const navigation = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Enquiries", href: "/admin/enquiries", icon: BarChart3 },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "Achievements", href: "/admin/achievements", icon: Trophy },
  { label: "Media", href: "/admin/media", icon: ImageIcon },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoutError, setLogoutError] = useState<string | null>(null);

  if (pathname === "/admin/login") {
    return <main className="min-h-screen bg-[#F5F1E8]">{children}</main>;
  }

  async function signOut() {
    const { error } = await createSupabaseBrowserClient().auth.signOut();
    if (error) {
      setLogoutError(error.message);
      return;
    }

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="fixed inset-0 z-[60] flex overflow-hidden bg-[#F5F1E8] text-[#1E1E1E]">
      <aside className="flex w-64 shrink-0 flex-col bg-[#1E1E1E] px-5 py-7 text-[#F5F1E8]">
        <Link href="/admin" className="flex items-center gap-3 font-serif text-lg font-semibold leading-6">
          <Image
            src="/inspire-me-mark.png"
            alt=""
            width={44}
            height={44}
            className="shrink-0 rounded-sm bg-white object-contain"
          />
          <span>Inspire Me Coaching Community</span>
        </Link>
        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#B8B8B0]">Admin Panel</p>
        <nav className="mt-10 flex flex-col gap-1" aria-label="Admin navigation">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                  active ? "bg-[#A3A380] font-semibold text-[#1E1E1E]" : "text-[#F5F1E8]/80 hover:bg-white/10"
                }`}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto">
          {logoutError && <p role="alert" className="mb-3 text-xs text-red-300">{logoutError}</p>}
          <button
            type="button"
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#F5F1E8]/80 hover:bg-white/10"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">{children}</div>
      </main>
    </div>
  );
}
