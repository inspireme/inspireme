import { NextResponse } from "next/server";
import { enquirySubmissionSchema } from "@/lib/validations/enquiry";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SupabaseEnvironmentError, getSupabaseEnv } from "@/lib/env";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitBuckets = new Map<string, { count: number; resetsAt: number }>();

function isRateLimited(request: Request) {
  const now = Date.now();
  const forwardedIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientIp = request.headers.get("x-real-ip")?.trim() || forwardedIp || "unknown";
  const bucket = rateLimitBuckets.get(clientIp);

  if (rateLimitBuckets.size > 2_000) {
    for (const [key, value] of rateLimitBuckets) {
      if (value.resetsAt <= now) rateLimitBuckets.delete(key);
    }
    while (rateLimitBuckets.size > 2_000) {
      const oldestKey = rateLimitBuckets.keys().next().value;
      if (!oldestKey) break;
      rateLimitBuckets.delete(oldestKey);
    }
  }

  if (!bucket || bucket.resetsAt <= now) {
    rateLimitBuckets.set(clientIp, { count: 1, resetsAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) return true;

  bucket.count += 1;
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "The request body must be valid JSON." },
      { status: 400 },
    );
  }
  const parsed = enquirySubmissionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json(
      { ok: false, error: "Unable to submit this enquiry." },
      { status: 400 },
    );
  }

  // This in-memory limit is best-effort per function instance; use a shared store for distributed abuse protection.
  if (isRateLimited(request)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  const type = parsed.data.type;
  const sourcePage = parsed.data.source_page ?? "/contact";
  let enquiry;

  if (parsed.data.type === "consultation") {
    enquiry = {
      type,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      program: parsed.data.program,
      organisation: null,
      event_date: null,
      audience_size: null,
      topic: null,
      message: parsed.data.message,
      source_page: sourcePage,
    };
  } else if (parsed.data.type === "speaking") {
    enquiry = {
      type,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      program: null,
      organisation: parsed.data.organisation,
      event_date: parsed.data.event_date,
      audience_size: parsed.data.audience_size,
      topic: parsed.data.topic,
      message: parsed.data.message,
      source_page: sourcePage,
    };
  } else {
    enquiry = {
      type,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      program: null,
      organisation: null,
      event_date: null,
      audience_size: null,
      topic: null,
      message: parsed.data.message,
      source_page: sourcePage,
    };
  }

  try {
    getSupabaseEnv();
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("enquiries").insert(enquiry);

    if (error) {
      console.error("Could not save enquiry:", error.message);
      return NextResponse.json(
        { ok: false, error: "We couldn’t send your enquiry right now. Please try again." },
        { status: 500 },
      );
    }
  } catch (error) {
    if (error instanceof SupabaseEnvironmentError) {
      console.error("Enquiry service configuration error:", error.message);
      return NextResponse.json(
        { ok: false, error: "The enquiry service is not configured. Please contact us directly." },
        { status: 503 },
      );
    }

    console.error(
      "Enquiry service request failed:",
      error instanceof Error ? error.message : "Unknown server error.",
    );
    return NextResponse.json(
      { ok: false, error: "We couldn’t send your enquiry right now. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
