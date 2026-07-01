"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { CartBadge } from "@/components/cart/cart-badge";
import { MobileNav } from "@/components/shared/mobile-nav";

const navLinks = [
  { href: "/menu", label: "Heritage Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/outlets", label: "Outlets" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const openCart = useCartStore((state) => state.openCart);

  return (
    <header className="sticky top-0 z-40 border-b border-hockkee-sepia/15 bg-hockkee-marble/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-heading text-lg text-hockkee-sepia">
            Hock Kee Heritage
          </span>
          <span className="text-xs tracking-widest text-hockkee-charcoal/60">
            福气安康 · Medan Pasar
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-hockkee-charcoal/80 transition-colors hover:text-hockkee-sepia"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden bg-hockkee-sepia hover:bg-hockkee-sepia/90 sm:inline-flex"
          >
            <Link href="/menu">Order Now</Link>
          </Button>
          <button
            aria-label="Open cart"
            onClick={openCart}
            className="relative flex size-9 items-center justify-center rounded-full text-hockkee-charcoal transition-colors hover:bg-hockkee-kaya/20"
          >
            <ShoppingBag className="size-5" />
            <CartBadge />
          </button>
          <MobileNav links={navLinks} />
        </div>
      </div>
    </header>
  );
}
