"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCartCount } from "@/lib/store/cart";

export function CartBadge() {
  const count = useCartCount();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key="cart-badge"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-hockkee-red px-1 text-[11px] font-semibold text-white"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
