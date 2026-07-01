"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/lib/store/cart";
import { MenuItem } from "@/types/menu";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const addToOrder = useCartStore((state) => state.addToOrder);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToOrder(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col overflow-hidden rounded-2xl border border-hockkee-sepia/15 bg-white"
    >
      <div className="relative h-44 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.heritageSignature && (
            <Badge className="bg-hockkee-red text-white">Heritage Signature</Badge>
          )}
          {item.medanPasarExclusive && (
            <Badge className="bg-hockkee-jade text-white">Medan Pasar Exclusive</Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-base text-hockkee-charcoal">
              {item.name}
            </h3>
            {item.nameChinese && (
              <p className="text-xs text-hockkee-charcoal/50">{item.nameChinese}</p>
            )}
          </div>
          <p className="shrink-0 font-heading text-base text-hockkee-sepia">
            RM {item.price.toFixed(2)}
          </p>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-hockkee-charcoal/70">
          {item.description}
        </p>
        <Button
          onClick={handleAdd}
          className="mt-2 w-full bg-hockkee-sepia hover:bg-hockkee-sepia/90"
        >
          {added ? (
            <>
              <Check className="size-4" /> Added!
            </>
          ) : (
            <>
              <Plus className="size-4" /> Add to Order
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
