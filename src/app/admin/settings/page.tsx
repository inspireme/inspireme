import { requireAdminUser } from "@/lib/supabase/require-admin";

export default async function AdminSettingsPage() {
  await requireAdminUser();
  // TODO: Add authenticated settings management.
  return (
    <div className="rounded-lg border border-[#D5D1C7] bg-white p-8">
      <p className="text-sm text-[#707064]">Admin Panel</p>
      <h1 className="mt-1 font-serif text-3xl font-medium">Settings</h1>
      <p className="mt-4 text-[#55554D]">Coming soon. Settings will be managed here.</p>
    </div>
  );
}
