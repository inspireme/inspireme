import { requireAdminUser } from "@/lib/supabase/require-admin";
import MediaManager from "@/components/admin/MediaManager";
import type { MediaItem } from "@/lib/data/media";

export default async function AdminMediaPage() {
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("media_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load media items: ${error.message}`);
  }

  return (
    <div>
      <p className="text-sm text-[#707064]">Manage interviews, podcasts, articles, and social links</p>
      <h1 className="mt-1 font-serif text-3xl font-medium">Media</h1>
      <MediaManager items={(data ?? []) as MediaItem[]} />
    </div>
  );
}
