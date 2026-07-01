import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery — Hock Kee Heritage 福气安康 Medan Pasar",
  description:
    "A look inside Hock Kee Heritage Medan Pasar — kopitiam atmosphere, the historic square, and our heritage menu.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-sepia uppercase">
          Gallery
        </p>
        <h1 className="font-heading text-4xl text-hockkee-charcoal sm:text-5xl">
          A Glimpse Inside
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-hockkee-charcoal/75">
          Marble tabletops, charcoal-toasted memories, and the historic square
          that surrounds us.
        </p>
      </div>

      <GalleryGrid />
    </div>
  );
}
