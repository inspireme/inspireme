import Image from "next/image";

type StockPhotoProps = {
  src: string;
  alt: string;
  /** Tailwind aspect ratio class, so the page does not jump while the photo loads. */
  aspect: string;
  sizes: string;
  priority?: boolean;
  position?: string;
};

/** A temporary stock photo. The caption tells visitors that it does not show the author. */
export default function StockPhoto({ src, alt, aspect, sizes, priority = false, position = "object-center" }: StockPhotoProps) {
  return (
    <figure>
      <div className="overflow-hidden rounded-md border border-border/60 bg-secondary/20">
        <Image
          src={src}
          alt={alt}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className={`${aspect} ${position} w-full object-cover`}
        />
      </div>
      <figcaption className="mt-2 text-xs opacity-70">Illustrative stock photo</figcaption>
    </figure>
  );
}
