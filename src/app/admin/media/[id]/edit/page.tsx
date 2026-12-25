import Link from "next/link";
import { notFound } from "next/navigation";
import MediaItemForm from "@/components/admin/cms/MediaItemForm";
import type { MediaItem } from "@/lib/data/media";
import { requireAdminUser } from "@/lib/supabase/require-admin";

export default async function EditMediaItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdminUser();
  const { data, error } = await supabase
    .from("media_items")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load this media item: ${error.message}`);
  }
  if (!data) notFound();

  const item = data as MediaItem;
  return (
    <div>
      <Link href="/admin/media" className="text-sm font-medium text-[#707064] hover:text-[#1E1E1E]">
        ← All media
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-medium">Edit media item</h1>
      <p className="mt-2 text-sm text-[#707064]">{item.title}</p>
      <div className="mt-8">
        <MediaItemForm key={item.id} item={item} />
      </div>
    </div>
  );
}
