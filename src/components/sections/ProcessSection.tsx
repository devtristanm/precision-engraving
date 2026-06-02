"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs, stagger } from "@/lib/animation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Your Vision",
    description:
      "Share your project details through our online quote system. Upload reference images, describe your design, and tell us about the piece you want engraved.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="6" y="4" width="28" height="32" rx="2" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="12" y1="12" x2="28" y2="12" stroke="#D4AF37" strokeWidth="1" />
        <line x1="12" y1="18" x2="28" y2="18" stroke="#D4AF37" strokeWidth="1" />
        <line x1="12" y1="24" x2="20" y2="24" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="30" cy="30" r="6" fill="#0B0B0B" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="27" y1="30" x2="33" y2="30" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="30" y1="27" x2="30" y2="33" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design Consultation",
    description:
      "Our expert designers review your brief and create a digital proof. We collaborate with you until every detail is exactly right before any engraving begins.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <circle cx="20" cy="20" r="14" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="6" stroke="#D4AF37" strokeWidth="1" />
        <line x1="20" y1="6" x2="20" y2="14" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="26" x2="20" y2="34" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="6" y1="20" x2="14" y2="20" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="26" y1="20" x2="34" y2="20" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="20" r="2" fill="#D4AF37" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Precision Engineering",
    description:
      "Using state-of-the-art CNC and fiber laser technology, our craftsmen execute the approved design with micron-level precision on your piece.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 8L32 14V26L20 32L8 26V14L20 8Z" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M20 14L26 17V23L20 26L14 23V17L20 14Z" stroke="#D4AF37" strokeWidth="1" opacity="0.6" />
        <circle cx="20" cy="20" r="2" fill="#D4AF37" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Quality Inspection",
    description:
      "Each piece undergoes a rigorous multi-point quality inspection. We examine every detail under magnification before your piece leaves our studio.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <circle cx="18" cy="18" r="10" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="25" y1="25" x2="34" y2="34" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 18l3 3 6-6" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Secure Delivery",
    description:
      "Your engraved piece is carefully packaged in premium protective packaging and shipped fully insured to your door, ready to impress.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="6" y="16" width="28" height="18" rx="2" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M6 22h28" stroke="#D4AF37" strokeWidth="0.8" />
        <path d="M14 16V10a6 6 0 1112 0v6" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="27" r="3" stroke="#D4AF37" strokeWidth="1" />
      </svg>
    ),
  },
];

export function ProcessSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, amount: 0.3 });

  return (
    <section className="relative py-32 bg-[#080808]" id="process">
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
          transformOrigin: "0% 50%",
        }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: ease.out }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-24">
          <AnimatedLabel text="How It Works" className="justify-center mb-6" delay={0} />
          <AnimatedText
            text="The Precision Process"
            variant="skew"
            className="font-[var(--font-heading)] text-[clamp(2.5rem,6vw,5rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
            delay={0.1}
          />
          <ScrollReveal variant="blurSlide" delay={0.2}>
            <p className="text-[#9A9A9A] max-w-xl mx-auto leading-relaxed">
              From concept to completion, every project follows our proven
              process to ensure flawless results every time.
            </p>
          </ScrollReveal>
        </div>

        {/* Steps */}
        <div className="relative" ref={lineRef}>
          {/* Animated connecting line — desktop */}
          <div className="hidden lg:block absolute top-[2.75rem] left-[10%] right-[10%] h-px overflow-hidden">
            {/* Track */}
            <div className="absolute inset-0 bg-white/[0.04]" />
            {/* Animated gold fill */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(90deg, #D4AF37, rgba(212,175,55,0.2))",
                transformOrigin: "0% 50%",
              }}
              initial={{ scaleX: 0 }}
              animate={lineInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 2, ease: ease.out, delay: 0.4 }}
            />
            {/* Traveling pulse */}
            {lineInView && (
              <motion.div
                className="absolute top-0 bottom-0 w-20 blur-sm"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.8), transparent)",
                }}
                initial={{ x: "-10%" }}
                animate={{ x: "120%" }}
                transition={{
                  duration: 2.2,
                  ease: ease.out,
                  delay: 0.4,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <ProcessStep key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <ScrollReveal variant="depth" delay={0.2} className="mt-20">
          <div className="relative p-10 border border-white/[0.06] rounded-sm bg-gradient-to-br from-white/[0.02] to-transparent overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 opacity-[0.04] pointer-events-none">
              <svg viewBox="0 0 200 200" fill="none">
                <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" stroke="#D4AF37" strokeWidth="1" />
                <polygon points="100,35 165,67 165,133 100,165 35,133 35,67" stroke="#D4AF37" strokeWidth="0.5" />
              </svg>
            </div>

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="font-[var(--font-heading)] text-2xl md:text-3xl font-bold text-[#F8F8F8] mb-3">
                  Ready to Start Your Project?
                </h3>
                <p className="text-[#9A9A9A] max-w-md text-sm">
                  Get a free, no-obligation quote in minutes. Our team responds
                  within 24 hours.
                </p>
              </div>
              <motion.div whileHover="hover" className="flex-shrink-0">
                <Link
                  href="/quote"
                  className="group relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:shadow-[0_0_35px_rgba(212,175,55,0.35)] transition-shadow duration-500"
                >
                  <motion.span
                    className="absolute inset-0 bg-[#F5D073]"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3, ease: ease.out }}
                  />
                  <span className="relative">Get Free Quote</span>
                  <motion.span
                    className="relative"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </Link>
              </motion.div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduce = useReducedMotion();

  return (
    <div ref={ref} className="flex flex-col items-center text-center group">
      {/* Icon circle */}
      <motion.div
        className="relative mb-6 w-24 h-24 rounded-full border border-white/[0.07] flex items-center justify-center"
        initial={shouldReduce ? {} : { opacity: 0, scale: 0.7, y: 20 }}
        animate={
          isInView
            ? { opacity: 1, scale: 1, y: 0 }
            : shouldReduce
            ? {}
            : { opacity: 0, scale: 0.7, y: 20 }
        }
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 18,
          delay: index * 0.1 + 0.3,
        }}
        whileHover={{ scale: 1.06, borderColor: "rgba(212,175,55,0.3)" }}
      >
        {/* Animated glow ring — pulses after step completes */}
        <motion.div
          className="absolute inset-0 rounded-full border border-[#D4AF37]/0"
          animate={
            isInView
              ? {
                  borderColor: [
                    "rgba(212,175,55,0)",
                    "rgba(212,175,55,0.3)",
                    "rgba(212,175,55,0)",
                  ],
                  scale: [1, 1.18, 1],
                }
              : {}
          }
          transition={{
            duration: 2.5,
            delay: index * 0.25 + 1.5,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut",
          }}
        />
        {/* Background */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={isInView ? { backgroundColor: "rgba(212,175,55,0.04)" } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.6 }}
        />
        {step.icon}

        {/* Step badge */}
        <motion.div
          className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#D4AF37] flex items-center justify-center"
          initial={shouldReduce ? {} : { scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ type: "spring", stiffness: 200, damping: 18, delay: index * 0.1 + 0.6 }}
        >
          <span className="text-[#0B0B0B] text-[10px] font-bold">{index + 1}</span>
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.h3
        className="font-[var(--font-heading)] text-base font-semibold text-[#F8F8F8] mb-3 group-hover:text-[#D4AF37] transition-colors duration-300"
        initial={shouldReduce ? {} : { opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: duration.normal, ease: ease.out, delay: index * 0.1 + 0.55 }}
      >
        {step.title}
      </motion.h3>

      {/* Description */}
      <motion.p
        className="text-[#9A9A9A] text-sm leading-relaxed"
        initial={shouldReduce ? {} : { opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: duration.normal, ease: ease.out, delay: index * 0.1 + 0.7 }}
      >
        {step.description}
      </motion.p>
    </div>
  );
}
