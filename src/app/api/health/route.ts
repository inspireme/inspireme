import { connection, NextResponse } from "next/server";
import { getSupabaseEnv } from "@/lib/env";

export async function GET() {
  await connection();
  let supabaseConfigured = false;

  try {
    getSupabaseEnv();
    supabaseConfigured = true;
  } catch {
    supabaseConfigured = false;
  }

  return NextResponse.json({ ok: true, supabaseConfigured });
}
