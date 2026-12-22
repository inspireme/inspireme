"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const { error } = await createSupabaseBrowserClient().auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setErrorMessage("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <div className="rounded-lg border border-[#B8B8B0] bg-white p-8 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Image
            src="/inspire-me-mark.png"
            alt=""
            width={48}
            height={48}
            className="rounded-sm bg-white object-contain"
          />
          <span className="font-serif text-lg font-semibold">Inspire Me Coaching Community</span>
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#707064]">Admin Panel</p>
        <h1 className="mt-3 font-serif text-3xl font-medium">Welcome back</h1>
        <p className="mt-2 text-sm text-[#606058]">Sign in to manage enquiries and community content.</p>
        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
          <label className="text-sm font-medium">
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-md border border-[#B8B8B0] bg-[#F5F1E8] px-3 py-2.5 outline-none focus:border-[#77775B]"
            />
          </label>
          <label className="text-sm font-medium">
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-md border border-[#B8B8B0] bg-[#F5F1E8] px-3 py-2.5 outline-none focus:border-[#77775B]"
            />
          </label>
          {errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-[#1E1E1E] px-4 py-3 text-sm font-semibold text-[#F5F1E8] disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
