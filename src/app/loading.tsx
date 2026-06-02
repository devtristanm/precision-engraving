"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]">
      <motion.div
        className="flex flex-col items-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Logo animation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="18,2 34,10 34,26 18,34 2,26 2,10"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <polygon
              points="18,8 28,13 28,23 18,28 8,23 8,13"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.8"
              opacity="0.5"
            />
            <circle cx="18" cy="18" r="3" fill="#D4AF37" />
          </svg>
        </motion.div>

        {/* Loading bar */}
        <div className="w-40 h-px bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-[#D4AF37]"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="text-[#9A9A9A] text-xs tracking-[0.4em] uppercase">
          Precision Engraving Co.
        </div>
      </motion.div>
    </div>
  );
}
