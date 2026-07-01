import { FadeReveal } from "@/components/shared/fade-reveal";

export function MeaningOfName() {
  return (
    <section className="bg-hockkee-charcoal py-20 text-hockkee-marble">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <FadeReveal>
          <p className="text-xs font-medium tracking-[0.25em] text-hockkee-kaya uppercase">
            The Meaning Behind Our Name
          </p>
          <p className="mt-6 font-heading text-5xl text-hockkee-kaya sm:text-6xl">
            福气安康
          </p>
          <p className="mt-6 text-lg leading-relaxed text-hockkee-marble/85">
            Roughly translated, 福气安康 means &ldquo;blessed with good fortune
            and health.&rdquo; It&apos;s a simple wish, the kind exchanged over
            a warm cup of kopi and a bite of nostalgic home cuisine — in busy
            lives, these are comfort made simple. It carries the same warmth
            we hope to share with everyone who sits at our tables, whoever
            they are, wherever they&apos;re from.
          </p>
        </FadeReveal>
      </div>
    </section>
  );
}
