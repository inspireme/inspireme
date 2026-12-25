import Link from "next/link";
import { io } from "next/cache";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import type { Enquiry } from "@/lib/enquiries";
import { Suspense } from "react";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value));
}

function StatusBadge({ status }: { status: Enquiry["status"] }) {
  const styles: Record<Enquiry["status"], string> = {
    new: "bg-[#A3A380]/25 text-[#53533F]",
    contacted: "bg-blue-100 text-blue-800",
    converted: "bg-green-100 text-green-800",
    closed: "bg-stone-200 text-stone-700",
  };

  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>{status}</span>;
}


export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<p className="text-sm text-[#707064]">Loading dashboard...</p>}>
      <AdminDashboardContent />
    </Suspense>
  );
}

async function AdminDashboardContent() {
  await io();
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load the dashboard: ${error.message}`);
  }

  const enquiries = (data ?? []) as Enquiry[];
  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setUTCHours(0, 0, 0, 0);
  const weekStart = new Date(now);
  const daysSinceMonday = (weekStart.getUTCDay() + 6) % 7;
  weekStart.setUTCDate(weekStart.getUTCDate() - daysSinceMonday);
  weekStart.setUTCHours(0, 0, 0, 0);
  const newToday = enquiries.filter((item) => new Date(item.created_at) >= todayStart).length;
  const thisWeek = enquiries.filter((item) => new Date(item.created_at) >= weekStart).length;
  const followUps = enquiries.filter((item) => item.status === "new" || item.status === "contacted").length;
  const converted = enquiries.filter((item) => item.status === "converted").length;
  const typeCounts = enquiries.reduce<Record<Enquiry["type"], number>>(
    (counts, item) => {
      counts[item.type] += 1;
      return counts;
    },
    { consultation: 0, speaking: 0, contact: 0 },
  );
  const stats = [
    { label: "New enquiries today", value: newToday },
    { label: "Total this week", value: thisWeek },
    { label: "Pending follow-ups", value: followUps },
    { label: "Converted", value: converted },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-[#707064]">Your community at a glance</p>
          <h1 className="mt-1 font-serif text-3xl font-medium">Dashboard</h1>
        </div>
        <Link href="/admin/enquiries" className="rounded-md bg-[#1E1E1E] px-4 py-2.5 text-sm font-medium text-[#F5F1E8]">
          View all enquiries
        </Link>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Enquiry statistics">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-lg border border-[#D5D1C7] bg-white p-5">
            <p className="text-sm text-[#707064]">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
          </article>
        ))}
      </section>

      <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(250px,0.8fr)]">
        <section className="rounded-lg border border-[#D5D1C7] bg-white">
          <div className="flex items-center justify-between border-b border-[#E6E2D9] px-5 py-4">
            <h2 className="font-serif text-xl font-medium">Recent enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm font-medium underline underline-offset-4">See all</Link>
          </div>
          {enquiries.length === 0 ? (
            <p className="px-5 py-8 text-sm text-[#707064]">No enquiries yet. New submissions will appear here.</p>
          ) : (
            <ul className="divide-y divide-[#E6E2D9]">
              {enquiries.slice(0, 5).map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <Link href={`/admin/enquiries/${item.id}`} className="font-medium hover:underline">{item.name}</Link>
                    <p className="mt-1 truncate text-sm text-[#707064]">{item.email} · <span className="capitalize">{item.type}</span></p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={item.status} />
                    <time className="text-xs text-[#707064]">{formatDate(item.created_at)}</time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-lg border border-[#D5D1C7] bg-white p-5">
          <h2 className="font-serif text-xl font-medium">Enquiries by type</h2>
          <ul className="mt-5 flex flex-col gap-4">
            {Object.entries(typeCounts).map(([type, count]) => (
              <li key={type} className="flex items-center justify-between text-sm">
                <span className="capitalize text-[#55554D]">{type}</span>
                <span className="font-semibold">{count}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
