import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import EnquiryEditor from "@/components/admin/EnquiryEditor";
import type { Enquiry } from "@/lib/enquiries";
import { requireAdminUser } from "@/lib/supabase/require-admin";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default async function AdminEnquiryDetailPage({
  params,
}: PageProps<"/admin/enquiries/[id]">) {
  await connection();
  const { supabase } = await requireAdminUser();
  const { id } = await params;
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load this enquiry: ${error.message}`);
  }
  if (!data) notFound();

  const enquiry = data as Enquiry;
  const details: [string, string | null][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Type", enquiry.type],
    ["Program", enquiry.program],
    ["Organisation", enquiry.organisation],
    ["Event date", enquiry.event_date],
    ["Audience size", enquiry.audience_size],
    ["Topic", enquiry.topic],
    ["Source page", enquiry.source_page],
    ["Created at", formatDate(enquiry.created_at)],
  ];

  return (
    <div>
      <Link href="/admin/enquiries" className="text-sm font-medium text-[#55554D] underline underline-offset-4">← Back to enquiries</Link>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm capitalize text-[#707064]">{enquiry.type} enquiry</p>
          <h1 className="mt-1 font-serif text-3xl font-medium">{enquiry.name}</h1>
        </div>
      </div>

      <div className="mt-7 grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)]">
        <section className="rounded-lg border border-[#D5D1C7] bg-white p-5">
          <h2 className="font-serif text-xl font-medium">Enquiry details</h2>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#707064]">{label}</dt>
                <dd className="mt-1 break-words text-sm">{value || "—"}</dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[#707064]">Message</dt>
              <dd className="mt-2 whitespace-pre-wrap text-sm leading-6">{enquiry.message}</dd>
            </div>
          </dl>
        </section>
        <EnquiryEditor enquiry={enquiry} />
      </div>
    </div>
  );
}
