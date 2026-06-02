"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs } from "@/lib/animation";

const differentiators = [
  {
    id: "precision",
    headline: "Micron-Level Precision",
    detail: "±0.001 inch accuracy",
    description:
      "Our Tormach CNC and IPG fiber laser systems achieve tolerances that hand engravers cannot match. The result: crisp, consistent lines whether you order one piece or five hundred.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10">
        <circle cx="28" cy="28" r="22" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="28" cy="28" r="14" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="2 3" />
        <circle cx="28" cy="28" r="6" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="28" cy="28" r="2" fill="#D4AF37" />
        <line x1="28" y1="6" x2="28" y2="14" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="28" y1="42" x2="28" y2="50" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="6" y1="28" x2="14" y2="28" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="42" y1="28" x2="50" y2="28" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    metric: "0.001″",
    metricLabel: "Accuracy",
  },
  {
    id: "proof",
    headline: "You Approve Before We Cut",
    detail: "Zero-surprise guarantee",
    description:
      "Every project includes a digital proof — a high-fidelity preview of your engraving on your actual piece. Nothing touches a machine until you say yes.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10">
        <rect x="8" y="10" width="40" height="30" rx="3" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M16 46h24M28 40v6" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 25l6 6 14-12" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    metric: "100%",
    metricLabel: "Pre-Approved",
  },
  {
    id: "experience",
    headline: "15 Years of Craft",
    detail: "Specialists, not generalists",
    description:
      "We don't engrave keychains and wedding favors. Our team focuses exclusively on high-stakes engraving — golf equipment, sporting arms, and executive pieces that demand perfection.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10">
        <path d="M28 10l5.6 11.3 12.4 1.8-9 8.7 2.1 12.4L28 38.6l-11.1 5.6 2.1-12.4-9-8.7 12.4-1.8L28 10z" stroke="#D4AF37" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="28" cy="28" r="5" stroke="#D4AF37" strokeWidth="1" fill="#D4AF37" fillOpacity="0.15" />
      </svg>
    ),
    metric: "15+",
    metricLabel: "Years Active",
  },
  {
    id: "turnaround",
    headline: "Predictable Delivery",
    detail: "We don't miss deadlines",
    description:
      "Tournament in three weeks? Gift needed before Friday? Our production calendar is managed with the same precision as our engraving. Rush service available with same-week turnaround.",
    icon: (
      <svg viewBox="0 0 56 56" fill="none" className="w-10 h-10">
        <circle cx="28" cy="30" r="18" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M28 18v12l7 5" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 10h12M28 10v4" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    metric: "98%",
    metricLabel: "On-Time",
  },
];

const clientTypes = [
  { label: "PGA Tour Players", count: "40+" },
  { label: "Fortune 500 Companies", count: "120+" },
  { label: "Law Enforcement Agencies", count: "35+" },
  { label: "Golf Clubs & Courses", count: "200+" },
];

export function WhyUsSection() {
  return (
    <section className="relative py-32 bg-[#080808]" id="why-us">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 100%, rgba(212,175,55,0.03) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <AnimatedLabel text="Why Choose Us" className="mb-6" delay={0} />
          <AnimatedText
            text="The Standard Other Engravers Measure Against"
            variant="skew"
            className="font-[var(--font-heading)] text-[clamp(2.2rem,5vw,4rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
            delay={0.1}
          />
          <ScrollReveal variant="blurSlide" delay={0.2}>
            <p className="text-[#9A9A9A] leading-relaxed">
              There are hundreds of engraving services. Here is why the clients who
              care most — PGA professionals, custom gunsmiths, Fortune 500 procurement
              teams — come to us and stay.
            </p>
          </ScrollReveal>
        </div>

        {/* Differentiators grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
          {differentiators.map((item, i) => (
            <DifferentiatorCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Client type social proof */}
        <ScrollReveal variant="depth" delay={0.1}>
          <div className="border border-white/[0.05] rounded-sm p-8 md:p-10 bg-gradient-to-br from-white/[0.015] to-transparent">
            <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start md:items-center">
              <div className="flex-shrink-0">
                <p className="text-[#9A9A9A] text-xs tracking-widest uppercase mb-3">
                  Trusted By
                </p>
                <div className="font-[var(--font-heading)] text-5xl font-bold gold-gradient-text">
                  10,000+
                </div>
                <div className="text-[#9A9A9A] text-sm mt-1">Pieces completed</div>
              </div>

              <div className="w-px h-16 bg-white/[0.06] hidden md:block flex-shrink-0" />

              <div className="grid grid-cols-2 gap-x-12 gap-y-5 flex-1">
                {clientTypes.map((ct, i) => (
                  <motion.div
                    key={ct.label}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, type: "spring", stiffness: 90, damping: 18 }}
                  >
                    <div className="w-1 h-6 bg-[#D4AF37] rounded-full flex-shrink-0" />
                    <div>
                      <div className="text-[#F8F8F8] text-sm font-semibold">{ct.count}</div>
                      <div className="text-[#9A9A9A] text-xs">{ct.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link
                href="/quote"
                className="flex-shrink-0 group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D4AF37] text-[#0B0B0B] text-xs tracking-widest uppercase font-bold rounded-sm hover:bg-[#F5D073] transition-colors duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                Join Them
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={14} />
                </motion.span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function DifferentiatorCard({
  item,
  index,
}: {
  item: (typeof differentiators)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="relative group overflow-hidden rounded-sm border border-white/[0.06] p-7 md:p-8 cursor-default"
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 20,
        delay: index * 0.1,
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.008 }}
    >
      {/* Hover gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 10% 10%, rgba(212,175,55,0.06) 0%, transparent 60%)",
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: duration.normal }}
      />

      {/* Top wipe line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-[#D4AF37]"
        style={{ transformOrigin: "0% 50%" }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: ease.out }}
      />

      <div className="relative flex gap-5 md:gap-7">
        {/* Metric — large number */}
        <div className="flex-shrink-0 text-right hidden sm:flex flex-col items-end pt-1">
          <div className="font-[var(--font-heading)] text-3xl font-bold gold-gradient-text leading-none">
            {item.metric}
          </div>
          <div className="text-[#9A9A9A] text-[10px] tracking-widest uppercase mt-1">
            {item.metricLabel}
          </div>
        </div>

        <div className="w-px bg-white/[0.06] hidden sm:block flex-shrink-0" />

        <div className="flex-1">
          {/* Icon */}
          <motion.div
            className="mb-4"
            animate={hovered ? { rotate: 5, scale: 1.05 } : { rotate: 0, scale: 1 }}
            transition={{ type: "spring", ...springs.snappy }}
          >
            {item.icon}
          </motion.div>

          <h3 className="font-[var(--font-heading)] text-lg md:text-xl font-bold text-[#F8F8F8] mb-1">
            {item.headline}
          </h3>
          <p className="text-[#D4AF37] text-xs tracking-wider uppercase mb-3 font-medium">
            {item.detail}
          </p>
          <p className="text-[#9A9A9A] text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
