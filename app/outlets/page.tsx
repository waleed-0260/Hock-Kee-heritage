import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { Badge } from "@/components/ui/badge";
import { PLACEHOLDER_IMAGE } from "@/lib/data/image";

export const metadata: Metadata = {
  title: "Find Our Outlets — Hock Kee Heritage 福气安康",
  description:
    "Find the Hock Kee Heritage flagship at Medan Pasar, plus the wider network of 15+ Hock Kee outlets across Malaysia.",
};

const otherOutlets = [
  "Hock Kee Kopitiam — Bangsar",
  "Hock Kee Kopitiam — Petaling Jaya",
  "Hock Kee Kopitiam — Subang Jaya",
  "Hock Kee Kopitiam — Cheras",
  "Hock Kee Kopitiam — Puchong",
  "Hock Kee Kopitiam — Klang",
];

export default function OutletsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <FadeReveal>
        <p className="mb-3 text-center text-xs font-medium tracking-[0.2em] text-hockkee-sepia uppercase">
          Find Our Outlets
        </p>
        <h1 className="text-center font-heading text-4xl text-hockkee-charcoal sm:text-5xl">
          The Flagship, and Beyond
        </h1>
      </FadeReveal>

      <FadeReveal delay={0.1}>
        <div className="mt-12 overflow-hidden rounded-2xl border border-hockkee-sepia/15 bg-white md:grid md:grid-cols-2">
          <div className="relative h-64 w-full md:h-full">
            <Image
              src={PLACEHOLDER_IMAGE}
              alt="Hock Kee Heritage Medan Pasar flagship storefront"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="p-8">
            <Badge className="bg-hockkee-red text-white">Flagship Outlet</Badge>
            <h2 className="mt-4 font-heading text-2xl text-hockkee-charcoal">
              Hock Kee Heritage 福气安康 — Medan Pasar
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-hockkee-charcoal/75">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-hockkee-sepia" />
                Ground Floor, 13 &amp; 15 Medan Pasar, City Centre, 50050
                Kuala Lumpur
              </li>
              <li className="flex gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-hockkee-sepia" />
                Daily, approx. 8:00am – 4:00pm
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-hockkee-charcoal/70">
              Our first heritage concept store, with a specially curated menu
              distinct from every other outlet.
            </p>
          </div>
        </div>
      </FadeReveal>

      <div className="mt-16">
        <FadeReveal>
          <SectionHeading
            eyebrow="Find a Hock Kee Near You"
            title="15+ Outlets Across Malaysia"
            description="Beyond Medan Pasar, Hock Kee Kopitiam serves the classics you love at outlets across the Klang Valley and beyond."
          />
        </FadeReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherOutlets.map((outlet, i) => (
            <FadeReveal key={outlet} delay={i * 0.05}>
              <div className="flex items-center gap-3 rounded-xl border border-hockkee-sepia/15 bg-white p-4">
                <MapPin className="size-5 shrink-0 text-hockkee-sepia" />
                <span className="text-sm text-hockkee-charcoal">{outlet}</span>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
