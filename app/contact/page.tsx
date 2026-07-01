import type { Metadata } from "next";
import { MapPin, Clock, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact — Hock Kee Heritage 福气安康 Medan Pasar",
  description:
    "Get in touch with Hock Kee Heritage Medan Pasar — address, phone, hours and a contact form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-sepia uppercase">
          Contact
        </p>
        <h1 className="font-heading text-4xl text-hockkee-charcoal sm:text-5xl">
          Get in Touch
        </h1>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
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
              <span>Daily, approx. 8:00am – 4:00pm</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-hockkee-sepia" />
              <span>+60 3-XXXX XXXX</span>
            </li>
          </ul>

          <div className="mt-8 flex h-56 w-full items-center justify-center rounded-2xl border border-hockkee-sepia/20 bg-white text-sm text-hockkee-charcoal/50">
            Map embed placeholder — Medan Pasar, Kuala Lumpur
          </div>
        </div>

        <div className="rounded-2xl border border-hockkee-sepia/15 bg-white p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
