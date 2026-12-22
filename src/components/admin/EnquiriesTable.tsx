"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { enquiryStatuses, enquiryTypes, type Enquiry } from "@/lib/enquiries";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value));
}

function statusStyle(status: Enquiry["status"]) {
  const styles: Record<Enquiry["status"], string> = {
    new: "bg-[#A3A380]/25 text-[#53533F]",
    contacted: "bg-blue-100 text-blue-800",
    converted: "bg-green-100 text-green-800",
    closed: "bg-stone-200 text-stone-700",
  };
  return styles[status];
}

export default function EnquiriesTable({ enquiries }: { enquiries: Enquiry[] }) {
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      const created = item.created_at.slice(0, 10);
      return (!type || item.type === type)
        && (!status || item.status === status)
        && (!fromDate || created >= fromDate)
        && (!toDate || created <= toDate)
        && (!query || item.name.toLowerCase().includes(query) || item.email.toLowerCase().includes(query));
    });
  }, [enquiries, type, status, fromDate, toDate, search]);

  function exportCsv() {
    const fields: (keyof Enquiry)[] = [
      "id", "type", "name", "email", "phone", "program", "organisation", "event_date",
      "audience_size", "topic", "message", "source_page", "status", "internal_notes", "created_at",
    ];
    const quote = (value: string | null) => `"${(value ?? "").replaceAll('"', '""')}"`;
    const csv = [
      fields.join(","),
      ...filtered.map((item) => fields.map((field) => quote(String(item[field] ?? ""))).join(",")),
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "inspire-me-enquiries.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const selectClass = "rounded-md border border-[#D5D1C7] bg-white px-3 py-2 text-sm";
  const inputClass = "min-w-0 rounded-md border border-[#D5D1C7] bg-white px-3 py-2 text-sm";

  return (
    <div>
      <div className="grid gap-3 rounded-lg border border-[#D5D1C7] bg-white p-4 sm:grid-cols-2 xl:grid-cols-5">
        <input aria-label="Search by name or email" placeholder="Search name or email" value={search} onChange={(event) => setSearch(event.target.value)} className={inputClass} />
        <select aria-label="Filter by type" value={type} onChange={(event) => setType(event.target.value)} className={selectClass}>
          <option value="">All types</option>
          {enquiryTypes.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)} className={selectClass}>
          <option value="">All statuses</option>
          {enquiryStatuses.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <input aria-label="From date" type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} className={inputClass} />
        <input aria-label="To date" type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} className={inputClass} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#707064]">{filtered.length} {filtered.length === 1 ? "enquiry" : "enquiries"}</p>
        <button type="button" onClick={exportCsv} disabled={filtered.length === 0} className="rounded-md border border-[#1E1E1E] px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40">
          Export CSV
        </button>
      </div>

      <div className="mt-3 overflow-x-auto rounded-lg border border-[#D5D1C7] bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#EAE5DA]/70 text-xs uppercase tracking-wide text-[#65655D]">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Received</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E2D9]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#F9F7F1]">
                <td className="px-4 py-4">
                  <Link href={`/admin/enquiries/${item.id}`} className="font-medium hover:underline">{item.name}</Link>
                  <p className="mt-1 text-xs text-[#707064]">{item.email}</p>
                </td>
                <td className="px-4 py-4 capitalize">{item.type}</td>
                <td className="px-4 py-4">{formatDate(item.created_at)}</td>
                <td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyle(item.status)}`}>{item.status}</span></td>
                <td className="px-4 py-4 text-right"><Link href={`/admin/enquiries/${item.id}`} className="font-medium underline underline-offset-4">Open</Link></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-12 text-center text-[#707064]">No enquiries match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
