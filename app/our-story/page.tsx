import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { PLACEHOLDER_IMAGE } from "@/lib/data/image";

export const metadata: Metadata = {
  title: "Our Story — Hock Kee Heritage 福气安康 Medan Pasar",
  description:
    "The story of Hock Kee Heritage 福气安康 — a tribute to Nanyang heritage, the 1980s Anglo-Nanyang café, and the meaning behind our name.",
};

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <FadeReveal>
        <p className="mb-3 text-center text-xs font-medium tracking-[0.2em] text-hockkee-sepia uppercase">
          Our Story
        </p>
        <h1 className="text-center font-heading text-4xl text-hockkee-charcoal sm:text-5xl">
          The Tastes of Memory Remain
        </h1>
      </FadeReveal>

      <FadeReveal delay={0.1}>
        <div className="relative mt-10 h-72 w-full overflow-hidden rounded-2xl sm:h-96">
          <Image
            src={PLACEHOLDER_IMAGE}
            alt="Hock Kee Heritage kopitiam interior"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
          />
        </div>
      </FadeReveal>

      <div className="mt-14 space-y-14">
        <FadeReveal>
          <SectionHeading
            eyebrow="Where It Began"
            title="Born from a Love of Nanyang Heritage"
            description="Hock Kee Kopitiam was born from the founder's deep love for Nanyang heritage — a tribute to the flavours and spirit of old-school Southeast Asia. Every dish, every cup of kopi, carries that same intention: not to reinvent, but to remember."
          />
        </FadeReveal>

        <FadeReveal>
          <SectionHeading
            eyebrow="The Atmosphere"
            title="Step Inside, and You're in 1980s Anglo-Nanyang KL"
            description="Warm marble-top tables. Old ceiling fans turning slowly overhead. Vintage signage. The aroma of kopi and kaya toast drifting through the room. This is the atmosphere we've spent years getting right — not a theme, but a feeling."
          />
        </FadeReveal>

        <FadeReveal>
          <SectionHeading
            eyebrow="A Single Table"
            title="The Unity of the Kopitiam"
            description="In the old kopitiams, people of all backgrounds would gather at a single table — chatting, laughing, sharing a pot of tea between strangers who became familiar faces. That unity, that simple joy, is at our heart. It's the reason our tables are round, our doors are open, and our menu welcomes everyone."
          />
        </FadeReveal>

        <FadeReveal>
          <SectionHeading
            eyebrow="Medan Pasar"
            title="Our First Heritage Concept Flagship"
            description="Medan Pasar — 'Market Square' — is one of Kuala Lumpur's oldest and most historically significant squares, the commercial heart of early colonial KL. It felt like the only fitting home for our first heritage concept flagship: a specially curated menu, a more polished and considered space, built in proud tribute to the square that shaped this city."
          />
        </FadeReveal>

        <FadeReveal>
          <SectionHeading
            eyebrow="福气安康"
            title="The Meaning Behind Our Name"
            description="福气安康 means, roughly, 'blessed with good fortune and health.' It's the kind of wish exchanged over a warm cup of kopi — comfort made simple, offered freely to everyone who walks through our doors."
          />
        </FadeReveal>
      </div>
    </div>
  );
}
