"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

const warmEase = [0.25, 0.46, 0.45, 0.94] as const;

export function FadeReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: warmEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
