import Link from "next/link";
import { AtSign, MessageCircle, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-hockkee-sepia/15 bg-hockkee-charcoal text-hockkee-marble/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-heading text-xl text-hockkee-kaya">Hock Kee Heritage</p>
          <p className="mt-1 text-lg tracking-widest">福气安康</p>
          <p className="mt-4 text-sm leading-relaxed text-hockkee-marble/60">
            The world changes, but the tastes of memory remain.
          </p>
          <span className="mt-4 inline-block rounded-full border border-hockkee-jade/40 px-3 py-1 text-xs tracking-wide text-hockkee-jade">
            Halal Certified
          </span>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-marble/50 uppercase">
            Explore
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/menu" className="hover:text-hockkee-kaya">Heritage Menu</Link></li>
            <li><Link href="/our-story" className="hover:text-hockkee-kaya">Our Story</Link></li>
            <li><Link href="/outlets" className="hover:text-hockkee-kaya">Outlets</Link></li>
            <li><Link href="/gallery" className="hover:text-hockkee-kaya">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-hockkee-kaya">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-marble/50 uppercase">
            Find Us
          </p>
          <ul className="space-y-3 text-sm text-hockkee-marble/80">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-hockkee-kaya" />
              Ground Floor, 13 &amp; 15 Medan Pasar, City Centre, 50050 Kuala Lumpur
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-hockkee-kaya" />
              Daily, approx. 8am – 4pm
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-hockkee-kaya" />
              +60 3-XXXX XXXX
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-hockkee-marble/50 uppercase">
            Follow
          </p>
          <div className="flex gap-3">
            <a
              href="https://instagram.com/hockkeekopitiam"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-full border border-hockkee-marble/20 transition-colors hover:border-hockkee-kaya hover:text-hockkee-kaya"
            >
              <AtSign className="size-4" />
            </a>
            <a
              href="https://facebook.com/HockKeeMalaysia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex size-9 items-center justify-center rounded-full border border-hockkee-marble/20 transition-colors hover:border-hockkee-kaya hover:text-hockkee-kaya"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-hockkee-marble/10 px-4 py-6 text-center text-xs text-hockkee-marble/50 sm:px-6">
        <p>
          Operated by Riz Kopitiam F&amp;B Group Sdn Bhd (Registration:
          201901019974 / 1329303-V)
        </p>
        <p className="mt-1">
          &copy; {new Date().getFullYear()} Hock Kee Heritage 福气安康. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
