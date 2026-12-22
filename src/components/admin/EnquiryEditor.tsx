"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { enquiryStatuses, type Enquiry, type EnquiryStatus } from "@/lib/enquiries";

export default function EnquiryEditor({ enquiry }: { enquiry: Enquiry }) {
  const router = useRouter();
  const [status, setStatus] = useState<EnquiryStatus>(enquiry.status);
  const [notes, setNotes] = useState(enquiry.internal_notes ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function saveChanges() {
    setIsSaving(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, internal_notes: notes }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setMessage(result.error ?? "Could not save your changes.");
        return;
      }

      setMessage("Changes saved.");
      router.refresh();
    } catch {
      setMessage("Could not save your changes. Please check your connection and try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="rounded-lg border border-[#D5D1C7] bg-white p-5">
      <h2 className="font-serif text-xl font-medium">Follow-up</h2>
      <label className="mt-5 block text-sm font-medium">
        Status
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value as EnquiryStatus)}
          className="mt-2 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2.5"
        >
          {enquiryStatuses.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
      <label className="mt-5 block text-sm font-medium">
        Internal notes
        <textarea
          rows={7}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Add private notes for your team..."
          className="mt-2 w-full resize-y rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2.5"
        />
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button type="button" disabled={isSaving} onClick={saveChanges} className="rounded-md bg-[#1E1E1E] px-4 py-2.5 text-sm font-medium text-[#F5F1E8] disabled:opacity-60">
          {isSaving ? "Saving..." : "Save changes"}
        </button>
        {message && <p role="status" className={`text-sm ${message === "Changes saved." ? "text-green-800" : "text-red-700"}`}>{message}</p>}
      </div>
    </section>
  );
}
