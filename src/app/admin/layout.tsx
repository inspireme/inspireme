import { headers } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { Suspense } from "react";
import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SupabaseEnvironmentError, getSupabaseEnv } from "@/lib/env";

const adminPathHeader = "x-admin-pathname";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminRouteGuard({ children }: { children: React.ReactNode }) {
  await connection();
  try {
    getSupabaseEnv();
  } catch (error) {
    if (error instanceof SupabaseEnvironmentError) {
      return (
        <main className="min-h-screen bg-[#F5F1E8] p-8 text-[#1E1E1E]">
          <div className="mx-auto mt-16 max-w-2xl rounded-lg border border-[#B8B8B0] bg-white p-8">
            <h1 className="font-serif text-3xl font-medium">
              Admin is not configured — check environment variables
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#707064]">
              Configure the Supabase URL and public anon key in the deployment environment, then redeploy.
            </p>
          </div>
        </main>
      );
    }
    throw error;
  }

  const requestHeaders = await headers();
  const pathname = requestHeaders.get(adminPathHeader);

  if (pathname !== "/admin/login") {
    let authenticated = false;
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      authenticated = !error && Boolean(user);
    } catch (error) {
      console.error(
        "Admin authentication check failed:",
        error instanceof Error ? error.message : "Unknown Supabase authentication error.",
      );
    }

    if (!authenticated) redirect("/admin/login");
  }

  return <AdminShell>{children}</AdminShell>;
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-[60] bg-[#F5F1E8]" />}>
      <AdminRouteGuard>{children}</AdminRouteGuard>
    </Suspense>
  );
}
