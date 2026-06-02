"use client";

import { motion } from "framer-motion";
import { ease, duration } from "@/lib/animation";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Wraps page content with a premium entrance animation.
 * Uses clip-path wipe + opacity for an Apple-grade feel.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
      transition={{
        duration: duration.slow,
        ease: ease.out,
      }}
    >
      {children}
    </motion.div>
  );
}
