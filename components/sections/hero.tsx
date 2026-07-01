"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PLACEHOLDER_IMAGE } from "@/lib/data/image";

const warmEase = [0.25, 0.46, 0.45, 0.94] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={PLACEHOLDER_IMAGE}
          alt="Warm kopitiam spread at Hock Kee Heritage Medan Pasar"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hockkee-charcoal/90 via-hockkee-charcoal/60 to-hockkee-charcoal/30" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-start px-4 py-28 sm:px-6 sm:py-36">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: warmEase }}
          className="mb-4 text-xs font-medium tracking-[0.25em] text-hockkee-kaya uppercase"
        >
          Medan Pasar Flagship — Est. Heritage Concept
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: warmEase }}
          className="font-heading text-4xl leading-tight text-hockkee-marble sm:text-5xl md:text-6xl"
        >
          A Taste of Old Kuala Lumpur — Nanyang Heritage, Curated for Medan Pasar
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: warmEase }}
          className="mt-6 max-w-xl text-base leading-relaxed text-hockkee-marble/85 sm:text-lg"
        >
          Born from a deep love for Nanyang heritage, Hock Kee Kopitiam is a
          tribute to the flavours and spirit of old-school Southeast Asia.
          This flagship store, set in one of KL&apos;s most storied squares,
          brings a specially curated menu to the historic heart of the city.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: warmEase }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <Button asChild size="lg" className="bg-hockkee-sepia hover:bg-hockkee-sepia/90">
            <Link href="/menu">View Heritage Menu</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-hockkee-marble/50 bg-transparent text-hockkee-marble hover:bg-hockkee-marble/10 hover:text-hockkee-marble"
          >
            <Link href="/menu">Order Now</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
