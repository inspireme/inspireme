"use client";

import { useState } from "react";
import Image from "next/image";

export default function ImageUrlField({
  name,
  label,
  defaultValue = "",
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [imageFailed, setImageFailed] = useState(false);
  let previewUrl = "";

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
      previewUrl = parsedUrl.toString();
    }
  } catch {
    previewUrl = "";
  }

  return (
    <div>
      <label className="block text-sm font-medium">
        {label}
        <input
          name={name}
          type="url"
          value={url}
          onChange={(event) => {
            setUrl(event.currentTarget.value);
            setImageFailed(false);
          }}
          className="mt-1 w-full rounded-md border border-[#D5D1C7] bg-[#F5F1E8] px-3 py-2 text-sm"
        />
      </label>
      {previewUrl && !imageFailed && (
        <div className="relative mt-3 aspect-video max-w-xl overflow-hidden rounded-md border border-[#D5D1C7] bg-[#EAE5DA]">
          <Image
            src={previewUrl}
            alt={`${label} preview`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 576px"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}
      {previewUrl && imageFailed && (
        <p className="mt-2 text-xs text-[#707064]">Image preview could not be loaded.</p>
      )}
    </div>
  );
}
