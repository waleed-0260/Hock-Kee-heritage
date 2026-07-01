import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { PLACEHOLDER_IMAGE } from "@/lib/data/image";

export function MedanPasarHeritage() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeReveal>
          <SectionHeading
            eyebrow="A Sense of Place"
            title="The Medan Pasar Heritage"
            align="center"
            className="mx-auto max-w-2xl"
            description="Medan Pasar — literally 'Market Square' — is one of Kuala Lumpur's oldest and most historically significant squares, the commercial heart of early colonial KL. It's here that we opened our first heritage concept flagship, a specially curated menu distinct from every other Hock Kee outlet, in proud tribute to the square that built this city."
          />
        </FadeReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "First Heritage Flagship",
              body: "The original concept store among 15+ Hock Kee outlets across Malaysia.",
            },
            {
              title: "Specially Curated Menu",
              body: "Dishes exclusive to Medan Pasar, alongside our best-loved classics.",
            },
            {
              title: "A Historic Square",
              body: "Set in the commercial heart of colonial-era Kuala Lumpur.",
            },
          ].map((item, i) => (
            <FadeReveal key={item.title} delay={i * 0.1}>
              <div className="rounded-2xl border border-hockkee-sepia/15 p-6">
                <div className="relative mb-4 h-32 w-full overflow-hidden rounded-xl">
                  <Image
                    src={PLACEHOLDER_IMAGE}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg text-hockkee-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-hockkee-charcoal/70">
                  {item.body}
                </p>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
