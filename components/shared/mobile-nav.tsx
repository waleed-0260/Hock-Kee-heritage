"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function MobileNav({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open menu"
          className="flex size-9 items-center justify-center rounded-full text-hockkee-charcoal transition-colors hover:bg-hockkee-kaya/20 lg:hidden"
        >
          <Menu className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-hockkee-marble">
        <SheetHeader>
          <SheetTitle className="text-hockkee-sepia">
            Hock Kee Heritage
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-base font-medium text-hockkee-charcoal transition-colors hover:bg-hockkee-kaya/10 hover:text-hockkee-sepia"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="mt-3 bg-hockkee-sepia hover:bg-hockkee-sepia/90">
            <Link href="/menu" onClick={() => setOpen(false)}>
              Order Now
            </Link>
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
