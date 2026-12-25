import EnquiriesTable from "@/components/admin/EnquiriesTable";
import { connection } from "next/server";
import type { Enquiry } from "@/lib/enquiries";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { Suspense } from "react";

export default async function AdminEnquiriesPage() {
  await connection();
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load enquiries: ${error.message}`);
  }

  return (
    <div>
      <p className="text-sm text-[#707064]">Manage and follow up on incoming messages</p>
      <h1 className="mt-1 font-serif text-3xl font-medium">Enquiries</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-[#707064]">Loading filters...</p>}>
          <EnquiriesTable enquiries={(data ?? []) as Enquiry[]} />
        </Suspense>
      </div>
    </div>
  );
}
