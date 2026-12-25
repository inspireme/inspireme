import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function MobileCta() {
  return (
    <Link
      href="/contact#consultation"
      aria-label="Book a free consultation"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform motion-safe:hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:hidden"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </Link>
  );
}
