import type { Metadata } from "next";
import { MenuTabs } from "@/components/sections/menu-tabs";

export const metadata: Metadata = {
  title: "Heritage Menu — Hock Kee Heritage 福气安康 Medan Pasar",
  description:
    "Explore the specially curated Heritage Menu at Hock Kee Heritage Medan Pasar — Nanyang kopi, charcoal toast, nasi, noodles, mains and more.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-sepia uppercase">
          Heritage Menu
        </p>
        <h1 className="font-heading text-4xl text-hockkee-charcoal sm:text-5xl">
          Curated for Medan Pasar
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-hockkee-charcoal/75">
          This flagship outlet carries a specially curated menu distinct from
          other Hock Kee outlets — heritage classics alongside dishes made
          only here.
        </p>
      </div>

      <MenuTabs />
    </div>
  );
}
