"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs, stagger } from "@/lib/animation";

const testimonials = [
  {
    id: 1,
    name: "James Whitfield",
    role: "PGA Club Pro · Scottsdale, AZ",
    avatar: "JW",
    rating: 5,
    text: "The engraving on my Scotty Cameron putter is absolutely incredible. The detail, the depth, the precision — it's beyond anything I expected. People ask about it every round. Worth every penny.",
    service: "Golf Club Engraving",
    outcome: "Delivered in 6 days",
    platform: "Google",
    accentColor: "#D4AF37",
  },
  {
    id: 2,
    name: "Robert Chen",
    role: "Competitive Shooter · Tucson, AZ",
    avatar: "RC",
    rating: 5,
    text: "I had my 1911 slide engraved with a custom Celtic knot pattern. The craftsmanship is museum quality. Clean lines, perfect depth, and a finish that looks factory-applied. Exceptional work.",
    service: "Firearm Component Engraving",
    outcome: "Free revision included",
    platform: "Facebook",
    accentColor: "#8BA3C0",
  },
  {
    id: 3,
    name: "Sarah Mitchell",
    role: "Events Director · Fortune 500 Tech Co.",
    avatar: "SM",
    rating: 5,
    text: "We ordered 200 custom engraved executive gifts for our annual gala. Every single piece was perfect. On-time delivery, consistent quality throughout, and a level of luxury our clients noticed immediately.",
    service: "Corporate Gifts",
    outcome: "200 pieces · 12-day delivery",
    platform: "Google",
    accentColor: "#C0C0C0",
  },
  {
    id: 4,
    name: "T. Davidson",
    role: "Tournament Director · SW Amateur Golf Assn.",
    avatar: "TD",
    rating: 5,
    text: "Precision Engraving Co. has handled our tournament trophies for three years running. The quality is consistently extraordinary — championship trophies that players cherish for life.",
    service: "Trophy & Award Engraving",
    outcome: "Annual contract · 3 years",
    platform: "Google",
    accentColor: "#D4AF37",
  },
  {
    id: 5,
    name: "Michael Torres",
    role: "Custom Knife Maker · Santa Fe, NM",
    avatar: "MT",
    rating: 5,
    text: "As a craftsman myself, I'm extremely particular about the work I allow on my products. The laser engraving these guys did on my Damascus blades was nothing short of extraordinary.",
    service: "Custom CNC Engraving",
    outcome: "Ongoing partnership",
    platform: "Facebook",
    accentColor: "#7CB87C",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const shouldReduce = useReducedMotion();

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || shouldReduce) return;
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [isAutoPlaying, next, shouldReduce]);

  const t = testimonials[current];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      filter: "blur(8px)",
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      filter: "blur(6px)",
      scale: 0.97,
    }),
  };

  return (
    <section className="relative py-32 bg-[#080808] overflow-hidden" id="testimonials">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.025) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedLabel text="Client Stories" className="justify-center mb-6" delay={0} />
          <AnimatedText
            text="What Our Clients Say"
            variant="skew"
            className="font-[var(--font-heading)] text-[clamp(2.5rem,6vw,5rem)] font-bold text-[#F8F8F8] leading-tight mb-8"
            delay={0.1}
          />
          {/* Aggregate rating bar */}
          <ScrollReveal variant="blurSlide" delay={0.2}>
            <div className="inline-flex items-center gap-6 px-6 py-3 rounded-sm border border-white/[0.06] bg-white/[0.015]">
              <div className="flex items-baseline gap-2">
                <span className="font-[var(--font-heading)] text-3xl font-bold text-[#D4AF37]">4.9</span>
                <span className="text-[#9A9A9A] text-xs">/ 5</span>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <div className="h-6 w-px bg-white/10" />
              <div className="text-[#9A9A9A] text-xs text-left">
                <div className="text-[#F8F8F8] font-semibold text-sm">500+ Reviews</div>
                <div>Google · Facebook · Direct</div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Slider */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 22,
                mass: 0.6,
              }}
              className="luxury-card rounded-sm p-8 md:p-12 relative overflow-hidden"
            >
              {/* Subtle accent tint */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 80% 60% at 20% 20%, ${t.accentColor}06 0%, transparent 60%)`,
                }}
              />

              {/* Quote icon */}
              <motion.div
                className="absolute top-8 right-8"
                initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
                animate={{ opacity: 0.08, scale: 1, rotate: 0 }}
                transition={{ duration: duration.slow, ease: ease.out, delay: 0.2 }}
              >
                <Quote size={72} className="text-[#D4AF37]" />
              </motion.div>

              <div className="relative">
                {/* Stars — staggered */}
                <motion.div
                  className="flex gap-1 mb-5"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
                  }}
                >
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      variants={{
                        hidden: { opacity: 0, scale: 0.3, y: -6 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          transition: { type: "spring", stiffness: 200, damping: 15 },
                        },
                      }}
                    >
                      <Star size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Service tag */}
                <motion.div
                  className="inline-flex items-center gap-2 mb-6 px-3 py-1 border border-[#D4AF37]/20 rounded-sm bg-[#D4AF37]/5"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: duration.normal, ease: ease.out, delay: 0.15 }}
                >
                  <span className="text-xs text-[#D4AF37] tracking-widest uppercase">
                    {t.service}
                  </span>
                </motion.div>

                {/* Quote text */}
                <motion.blockquote
                  className="font-[var(--font-heading)] text-xl md:text-2xl text-[#F8F8F8] leading-relaxed mb-8 font-light italic"
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: duration.slow, ease: ease.out, delay: 0.2 }}
                >
                  &ldquo;{t.text}&rdquo;
                </motion.blockquote>

                {/* Author */}
                <motion.div
                  className="flex items-center justify-between flex-wrap gap-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.normal, ease: ease.out, delay: 0.35 }}
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8960A] flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.08, rotate: 5 }}
                      transition={{ type: "spring", ...springs.crisp }}
                    >
                      <span className="text-[#0B0B0B] font-bold text-sm">{t.avatar}</span>
                    </motion.div>
                    <div>
                      <div className="font-semibold text-[#F8F8F8]">{t.name}</div>
                      <div className="text-sm text-[#9A9A9A]">{t.role}</div>
                    </div>
                  </div>
                  {/* Outcome + Platform pill */}
                  <div className="flex items-center gap-3 flex-wrap">
                    {t.outcome && (
                      <span className="text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-sm bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/15 font-medium">
                        {t.outcome}
                      </span>
                    )}
                    {t.platform && (
                      <span className="text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-sm bg-white/[0.04] text-[#9A9A9A] border border-white/[0.06]">
                        via {t.platform}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Progress dots */}
            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className="relative overflow-hidden rounded-full"
                  animate={{
                    width: i === current ? 28 : 8,
                    backgroundColor: i === current ? "#D4AF37" : "rgba(255,255,255,0.15)",
                    height: 4,
                  }}
                  transition={{ type: "spring", ...springs.snappy }}
                  aria-label={`Go to ${i + 1}`}
                >
                  {i === current && (
                    <motion.div
                      className="absolute inset-0 bg-[#F5D073] rounded-full"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 5.5, ease: "linear", repeat: isAutoPlaying ? Infinity : 0 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              {[
                { action: prev, Icon: ChevronLeft, label: "Previous" },
                { action: next, Icon: ChevronRight, label: "Next" },
              ].map(({ action, Icon, label }) => (
                <motion.button
                  key={label}
                  onClick={action}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#9A9A9A] hover:text-[#D4AF37]"
                  whileHover={{ scale: 1.1, borderColor: "rgba(212,175,55,0.3)" }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", ...springs.crisp }}
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <ScrollReveal variant="depth" delay={0.3} className="mt-20">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: stagger.default, delayChildren: 0.2 } },
            }}
          >
            {[
              { label: "Ships Nationwide", icon: "🇺🇸" },
              { label: "Satisfaction Guaranteed", icon: "✓" },
              { label: "Insured Shipping", icon: "📦" },
              { label: "Rush Orders Available", icon: "⚡" },
            ].map((badge) => (
              <motion.div
                key={badge.label}
                className="flex items-center gap-3 p-4 border border-white/[0.06] rounded-sm"
                variants={{
                  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { type: "spring", ...springs.gentle },
                  },
                }}
                whileHover={{
                  borderColor: "rgba(212,175,55,0.2)",
                  backgroundColor: "rgba(212,175,55,0.03)",
                  scale: 1.02,
                }}
                transition={{ type: "spring", ...springs.snappy }}
              >
                <span className="text-xl">{badge.icon}</span>
                <span className="text-sm text-[#9A9A9A]">{badge.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
