import AdminShell from "@/components/admin/AdminShell";
import { Suspense } from "react";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-[60] bg-[#F5F1E8]" />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
