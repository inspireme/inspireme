"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";

type ActionResult = { ok?: true; error?: string };

export default function DeleteContentButton({
  id,
  title,
  action,
}: {
  id: string;
  title: string;
  action: (formData: FormData) => Promise<ActionResult>;
}) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!window.confirm(`Delete “${title}”? This cannot be undone.`)) return;

    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await action(formData);
      if (result.ok) {
        setMessage("Deleted.");
        router.refresh();
      } else {
        setMessage(result.error ?? "Could not delete this item.");
      }
    });
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-md border border-red-300 px-3 py-2 text-xs font-medium text-red-800 disabled:opacity-60"
      >
        {pending ? "Deleting..." : "Delete"}
      </button>
      {message && (
        <span role="status" className="text-xs text-[#707064]">
          {message}
        </span>
      )}
    </form>
  );
}
