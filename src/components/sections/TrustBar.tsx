"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ease, duration, stagger } from "@/lib/animation";

const trustItems = [
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0">
        <path d="M10 2L12.9 7.3 19 8.2 14.5 12.5 15.6 18.5 10 15.6 4.4 18.5 5.5 12.5 1 8.2 7.1 7.3 10 2Z" stroke="#D4AF37" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
    label: "4.9 / 5 Rating",
    sub: "500+ verified reviews",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0">
        <path d="M10 2L13 8H19L14 12L16 18L10 14L4 18L6 12L1 8H7L10 2Z" stroke="#D4AF37" strokeWidth="1.2" strokeLinejoin="round" fill="#D4AF37" fillOpacity="0.15" />
        <path d="M7 9l2 2 4-4" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Satisfaction Guaranteed",
    sub: "Free revisions until perfect",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0">
        <rect x="2" y="6" width="16" height="11" rx="1.5" stroke="#D4AF37" strokeWidth="1.2" />
        <path d="M6 6V4a4 4 0 018 0v2" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="10" cy="12" r="1.5" fill="#D4AF37" />
      </svg>
    ),
    label: "Fully Insured Returns",
    sub: "Your piece ships back protected",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0">
        <circle cx="10" cy="10" r="8" stroke="#D4AF37" strokeWidth="1.2" />
        <path d="M10 6v4l2.5 2.5" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "7–14 Day Turnaround",
    sub: "Rush 3–5 days available",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0">
        <path d="M3 10l4 4 10-8" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="10" r="8" stroke="#D4AF37" strokeWidth="1.2" />
      </svg>
    ),
    label: "ATF Compliant",
    sub: "All federal regulations followed",
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0">
        <path d="M18 9l-8 8L2 9M10 17V3" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Ships Nationwide",
    sub: "All 50 states accepted",
  },
];

export function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="relative bg-[#0D0D0D] border-y border-white/[0.04] py-8 overflow-hidden">
      {/* Subtle gold line top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.3) 30%, rgba(212,175,55,0.3) 70%, transparent 100%)",
          transformOrigin: "center",
        }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: ease.out }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="flex flex-col items-start gap-1.5 group"
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{
                duration: duration.normal,
                delay: i * 0.07,
                ease: ease.out,
              }}
            >
              <div className="flex items-center gap-2">
                {item.icon}
                <span className="text-[#F8F8F8] text-xs font-semibold leading-snug">
                  {item.label}
                </span>
              </div>
              <span className="text-[#9A9A9A] text-xs leading-snug pl-6">
                {item.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
