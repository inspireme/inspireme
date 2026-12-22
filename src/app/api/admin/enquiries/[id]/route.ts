import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { enquiryUpdateSchema } from "@/lib/validations/enquiry";

export async function PATCH(
  request: Request,
  context: RouteContext<"/api/admin/enquiries/[id]">,
) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { id } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const parsed = enquiryUpdateSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide a valid status and notes." }, { status: 400 });
  }

  const { error } = await supabase
    .from("enquiries")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    console.error("Could not update enquiry:", error.message);
    return NextResponse.json({ error: "Could not save this enquiry." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
