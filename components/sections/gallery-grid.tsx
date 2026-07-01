"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { PLACEHOLDER_IMAGE } from "@/lib/data/image";

const galleryItems = [
  "Kopitiam Atmosphere",
  "Medan Pasar Storefront",
  "Charcoal Polo Bun",
  "Kaya Butter Toast",
  "Kopi Brewing",
  "Teh Tarik Pour",
  "Nasi Lemak Spread",
  "Marble Tabletops",
  "Vintage Signage",
  "Chicken Noodle Soup",
  "Laksa Bowl",
  "Historic Medan Pasar Square",
];

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {galleryItems.map((label, i) => (
          <button
            key={label}
            onClick={() => setActiveIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-xl"
          >
            <Image
              src={PLACEHOLDER_IMAGE}
              alt={label}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-hockkee-charcoal/60 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="text-xs font-medium text-white">{label}</span>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
      >
        <DialogContent className="max-w-2xl sm:max-w-2xl">
          <DialogTitle className="sr-only">
            {activeIndex !== null ? galleryItems[activeIndex] : "Gallery image"}
          </DialogTitle>
          {activeIndex !== null && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={PLACEHOLDER_IMAGE}
                alt={galleryItems[activeIndex]}
                fill
                sizes="(max-width: 768px) 100vw, 700px"
                className="object-cover"
              />
            </div>
          )}
          {activeIndex !== null && (
            <p className="text-center font-heading text-sm text-hockkee-charcoal/80">
              {galleryItems[activeIndex]}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
