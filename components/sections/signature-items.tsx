import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { MenuItemCard } from "@/components/shared/menu-item-card";
import { signatureItems } from "@/lib/data/menu";

export function SignatureItems() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <FadeReveal>
        <SectionHeading
          eyebrow="Signature Items"
          title="Tastes You'll Remember"
          align="center"
          className="mx-auto max-w-2xl"
          description="A handful of the dishes that built our name — charcoal-baked, slow-brewed, and made the old way."
        />
      </FadeReveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {signatureItems.map((item, i) => (
          <FadeReveal key={item.id} delay={(i % 3) * 0.08}>
            <MenuItemCard item={item} />
          </FadeReveal>
        ))}
      </div>
    </section>
  );
}
