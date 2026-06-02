"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight, X, Phone } from "lucide-react";
import { ease, duration, springs } from "@/lib/animation";

/**
 * Floating CTA — appears after user scrolls past the hero (~800px).
 * Desktop: persistent pill bottom-right.
 * Mobile: handled by Navbar sticky bar — this only mounts on md+.
 */
export function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    if (!dismissed) setVisible(v > 700);
  });

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 right-6 z-40 hidden md:flex items-center gap-3"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          transition={{ type: "spring", ...springs.default }}
        >
          {/* Phone pill — secondary */}
          <motion.a
            href="tel:+15551234567"
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#151515] border border-white/10 text-[#9A9A9A] hover:text-[#D4AF37] hover:border-[#D4AF37]/25 transition-colors duration-300 text-xs tracking-wider backdrop-blur-sm shadow-xl shadow-black/40"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", ...springs.crisp }}
            aria-label="Call us"
          >
            <Phone size={14} />
            <span className="hidden lg:inline">Call Now</span>
          </motion.a>

          {/* Primary quote pill */}
          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", ...springs.crisp }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-[#D4AF37] blur-xl opacity-25 scale-110 pointer-events-none" />
            <Link
              href="/quote"
              className="relative flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D4AF37] text-[#0B0B0B] text-xs tracking-widest uppercase font-bold shadow-xl shadow-black/40 hover:bg-[#F5D073] transition-colors duration-300"
            >
              Get a Free Quote
              <ArrowRight size={13} />
            </Link>
          </motion.div>

          {/* Dismiss */}
          <motion.button
            onClick={() => setDismissed(true)}
            className="w-7 h-7 rounded-full bg-[#151515] border border-white/10 flex items-center justify-center text-[#9A9A9A] hover:text-[#F8F8F8] transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Dismiss"
          >
            <X size={11} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
