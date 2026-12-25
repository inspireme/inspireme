import Link from "next/link";
import MediaItemForm from "@/components/admin/cms/MediaItemForm";

export default function NewMediaItemPage() {
  return (
    <div>
      <Link href="/admin/media" className="text-sm font-medium text-[#707064] hover:text-[#1E1E1E]">
        ← All media
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-medium">Create media item</h1>
      <div className="mt-8">
        <MediaItemForm />
      </div>
    </div>
  );
}
