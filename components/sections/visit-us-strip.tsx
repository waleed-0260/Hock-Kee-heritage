import { MapPin, Clock, Phone, AtSign, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";

export function VisitUsStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <FadeReveal>
        <SectionHeading eyebrow="Find Us" title="Visit Us at Medan Pasar" />
      </FadeReveal>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <FadeReveal delay={0.1}>
          <ul className="space-y-5 text-hockkee-charcoal">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-hockkee-sepia" />
              <span>
                Ground Floor, 13 &amp; 15 Medan Pasar, City Centre, 50050
                Kuala Lumpur
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-hockkee-sepia" />
              <span>
                Daily, approx. 8:00am – 4:00pm (please confirm with outlet)
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-hockkee-sepia" />
              <span>+60 3-XXXX XXXX</span>
            </li>
            <li className="flex gap-3">
              <AtSign className="mt-1 size-5 shrink-0 text-hockkee-sepia" />
              <span>@hockkeekopitiam</span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-1 size-5 shrink-0 text-hockkee-sepia" />
              <span>HockKeeMalaysia</span>
            </li>
          </ul>
        </FadeReveal>
        <FadeReveal delay={0.2}>
          <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-hockkee-sepia/20 bg-white text-sm text-hockkee-charcoal/50 md:h-full">
            Map embed placeholder — Medan Pasar, Kuala Lumpur
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
