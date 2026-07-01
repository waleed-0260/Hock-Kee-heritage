import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { Button } from "@/components/ui/button";
import { PLACEHOLDER_IMAGE } from "@/lib/data/image";

export function OurStoryStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <FadeReveal>
          <SectionHeading
            eyebrow="Our Story"
            title="Born from a Love of Nanyang Heritage"
            description="Hock Kee Kopitiam is a tribute to the flavours and spirit of old-school Southeast Asia — a step back into a 1980s Anglo-Nanyang café, where people of all backgrounds would gather at a single table, chatting, laughing, sharing. That unity, that simple joy, is at our heart."
          />
          <Button asChild variant="outline" className="mt-6">
            <Link href="/our-story">Read Our Full Story</Link>
          </Button>
        </FadeReveal>
        <FadeReveal delay={0.15}>
          <div className="relative h-80 w-full overflow-hidden rounded-2xl">
            <Image
              src={PLACEHOLDER_IMAGE}
              alt="1980s Anglo-Nanyang kopitiam atmosphere"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
