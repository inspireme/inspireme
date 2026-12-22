import { NextResponse } from "next/server";
import { enquirySubmissionSchema } from "@/lib/validations/enquiry";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = enquirySubmissionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json(
      { error: "Unable to submit this enquiry." },
      { status: 400 },
    );
  }

  // TODO: Add a shared rate limiter before enabling public production traffic.
  const type = parsed.data.type;
  const referrer = request.headers.get("referer");
  const sourcePage = referrer ? new URL(referrer, request.url).pathname : "/contact";
  const supabase = await createSupabaseServerClient();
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

  const { error } = await supabase.from("enquiries").insert(enquiry);

  if (error) {
    console.error("Could not save enquiry:", error.message);
    return NextResponse.json(
      { error: "We couldn’t send your enquiry right now. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
