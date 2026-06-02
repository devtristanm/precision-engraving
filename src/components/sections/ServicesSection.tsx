"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs } from "@/lib/animation";

const services = [
  {
    id: "golf",
    number: "01",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <circle cx="24" cy="24" r="20" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="8" stroke="#D4AF37" strokeWidth="1" />
        <line x1="24" y1="4" x2="24" y2="44" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="2 3" />
        <line x1="4" y1="24" x2="44" y2="24" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="2 3" />
        <circle cx="24" cy="24" r="2" fill="#D4AF37" />
      </svg>
    ),
    title: "Golf Club Engraving",
    description:
      "Transform your game with personalized putter, wedge, and iron engraving. Custom designs, initials, logos, and artworks that make every swing uniquely yours.",
    features: ["Putters & Wedges", "Custom Logos", "Player Initials", "Tournament Editions"],
    href: "/services#golf",
  },
  {
    id: "firearm",
    number: "02",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <rect x="6" y="18" width="36" height="12" rx="2" stroke="#D4AF37" strokeWidth="1.5" />
        <rect x="28" y="30" width="8" height="10" rx="1" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="6" y1="24" x2="42" y2="24" stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="36" cy="18" r="3" stroke="#D4AF37" strokeWidth="1" />
        <line x1="10" y1="18" x2="10" y2="12" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Firearm Component Engraving",
    description:
      "Precision CNC engraving on slides, barrels, receivers, and components where legally permitted. Heritage designs, custom text, and detailed artwork.",
    features: ["Slide Engraving", "Serial Compliance", "Custom Artwork", "Cerakote Ready"],
    href: "/services#firearm",
  },
  {
    id: "trophy",
    number: "03",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <path d="M16 8h16v16a8 8 0 01-16 0V8z" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M8 12H16v8" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M32 12h8v8" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="32" x2="24" y2="40" stroke="#D4AF37" strokeWidth="1.5" />
        <rect x="16" y="40" width="16" height="4" rx="1" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="24" cy="20" r="3" fill="#D4AF37" opacity="0.6" />
      </svg>
    ),
    title: "Trophy & Award Engraving",
    description:
      "Make every achievement unforgettable. Custom engraving on trophies, plaques, medallions, and crystal awards with precision lettering and emblem work.",
    features: ["Corporate Awards", "Sports Trophies", "Plaques & Medals", "Crystal Pieces"],
    href: "/services#trophy",
  },
  {
    id: "corporate",
    number: "04",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <rect x="8" y="14" width="32" height="22" rx="2" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M16 14v-4a2 2 0 012-2h12a2 2 0 012 2v4" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="8" y1="24" x2="40" y2="24" stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="24" cy="29" r="3" stroke="#D4AF37" strokeWidth="1" />
      </svg>
    ),
    title: "Corporate Gifts",
    description:
      "Elevate your brand with bespoke engraved corporate gifts. Pens, flasks, watches, and premium metal accessories personalized for executives and clients.",
    features: ["Bulk Orders", "Brand Logos", "Executive Gifts", "Event Souvenirs"],
    href: "/services#corporate",
  },
  {
    id: "custom",
    number: "05",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <path d="M36 12L12 36" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="36" cy="12" r="6" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M12 28l8 8-8 4v-12z" stroke="#D4AF37" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="36" cy="12" r="2" fill="#D4AF37" />
      </svg>
    ),
    title: "Custom CNC & Laser Projects",
    description:
      "Have a unique vision? Bring any idea to life with our state-of-the-art CNC and fiber laser systems. No project too complex, no detail too fine.",
    features: ["Any Metal Surface", "Fine Detail Work", "3D Engraving", "Rush Available"],
    href: "/services#custom",
  },
];

export function ServicesSection() {
  return (
    <section className="relative py-32 bg-[#0B0B0B]" id="services">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,175,55,0.025) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="mb-20">
          <AnimatedLabel text="What We Do" className="mb-6" delay={0} />

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <AnimatedText
              text="Our Engraving Services"
              variant="skew"
              className="font-[var(--font-heading)] text-[clamp(2.5rem,6vw,5rem)] font-bold text-[#F8F8F8] leading-[1.05] max-w-xl"
              delay={0.1}
            />
            <ScrollReveal variant="slideLeft" delay={0.2}>
              <p className="text-[#9A9A9A] max-w-sm leading-relaxed text-sm">
                From golf clubs to corporate gifts, we engrave with the precision
                of a master craftsman and the consistency of modern technology.
              </p>
            </ScrollReveal>
          </div>

          {/* Metallic accent line */}
          <ScrollReveal variant="fade" delay={0.3}>
            <motion.div
              className="mt-8 h-px"
              style={{
                background:
                  "linear-gradient(90deg, #D4AF37 0%, rgba(212,175,55,0.2) 50%, transparent 100%)",
              }}
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: ease.out, delay: 0.4 }}
            />
          </ScrollReveal>
        </div>

        {/* ── Cards grid — top row ──────────────────────────────────────── */}
        <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(0, 3).map((service, i) => (
            <StaggerItem key={service.id}>
              <PremiumServiceCard service={service} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* ── Cards grid — bottom row ───────────────────────────────────── */}
        <StaggerContainer staggerDelay={0.08} delayChildren={0.15} className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {services.slice(3).map((service, i) => (
            <StaggerItem key={service.id}>
              <PremiumServiceCard service={service} index={i + 3} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* ── Bottom CTA row ─────────────────────────────────────────── */}
        <ScrollReveal variant="blurSlide" delay={0.2} className="mt-14">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-6 border border-white/[0.05] rounded-sm bg-white/[0.01]">
            <div>
              <p className="text-[#F8F8F8] text-sm font-medium mb-1">Not sure which service fits your project?</p>
              <p className="text-[#9A9A9A] text-xs">Submit a quick quote request and we'll guide you to the right option.</p>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <Link
                href="/services"
                className="text-[#D4AF37] text-xs tracking-widest uppercase font-medium inline-flex items-center gap-2 group"
              >
                All Services
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#0B0B0B] text-xs tracking-widest uppercase font-bold rounded-sm hover:bg-[#F5D073] transition-colors duration-300"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function PremiumServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const springRotX = useSpring(rotateX, { stiffness: 200, damping: 30, mass: 0.4 });
  const springRotY = useSpring(rotateY, { stiffness: 200, damping: 30, mass: 0.4 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rotateY.set((px - 0.5) * 14);
      rotateX.set((0.5 - py) * 14);
      glowX.set(px * 100);
      glowY.set(py * 100);
    },
    [rotateX, rotateY, glowX, glowY]
  );

  const handleLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
    setIsHovered(false);
  }, [rotateX, rotateY, glowX, glowY]);

  return (
    <motion.div
      ref={ref}
      className="luxury-card group relative overflow-hidden rounded-sm p-8 h-full cursor-pointer"
      style={{
        rotateX: springRotX,
        rotateY: springRotY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.012 }}
      transition={{ type: "spring", ...springs.snappy }}
    >
      {/* Tracked spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-[inherit]"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, rgba(212,175,55,0.07) 0%, transparent 55%)`
            : "none",
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />

      {/* Top shimmer line — reveal on hover */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #D4AF37 50%, transparent 100%)",
        }}
        animate={{ scaleX: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
        transition={{ duration: duration.normal, ease: ease.out }}
      />

      {/* Ghost number */}
      <div
        className="absolute top-4 right-5 font-[var(--font-heading)] text-[5.5rem] font-bold leading-none select-none pointer-events-none transition-all duration-700"
        style={{
          color: isHovered ? "rgba(212,175,55,0.06)" : "rgba(255,255,255,0.03)",
        }}
      >
        {service.number}
      </div>

      {/* Icon — 3D lift on hover */}
      <motion.div
        className="relative mb-7 w-14 h-14 rounded-sm border flex items-center justify-center transition-colors duration-500"
        style={{
          backgroundColor: isHovered ? "rgba(212,175,55,0.05)" : "rgba(255,255,255,0.02)",
          borderColor: isHovered ? "rgba(212,175,55,0.22)" : "rgba(255,255,255,0.06)",
          transformStyle: "preserve-3d",
          transform: isHovered ? "translateZ(12px) scale(1.06) rotate(4deg)" : "translateZ(0px)",
          transition: "transform 0.4s cubic-bezier(0.25,0.1,0.25,1), background-color 0.4s, border-color 0.4s",
        }}
      >
        {service.icon}
        {/* Icon inner glow */}
        <motion.div
          className="absolute inset-0 rounded-[inherit]"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Title */}
      <h3
        className="font-[var(--font-heading)] text-xl font-semibold mb-3 transition-colors duration-300"
        style={{ color: isHovered ? "#D4AF37" : "#F8F8F8" }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-[#9A9A9A] text-sm leading-relaxed mb-6">
        {service.description}
      </p>

      {/* Feature tags */}
      <div className="flex flex-wrap gap-2 mb-7">
        {service.features.map((feature, fi) => (
          <motion.span
            key={feature}
            className="text-xs text-[#9A9A9A] border rounded-sm px-2 py-1 transition-colors duration-300"
            style={{
              borderColor: isHovered ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.06)",
            }}
            animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0.7, y: 0 }}
            transition={{ delay: fi * 0.05 }}
          >
            {feature}
          </motion.span>
        ))}
      </div>

      {/* CTAs row */}
      <div className="flex items-center gap-4">
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 text-[#D4AF37] text-xs tracking-widest uppercase font-medium transition-all duration-300"
          style={{ opacity: isHovered ? 1 : 0.5 }}
        >
          <motion.span animate={isHovered ? { x: 0 } : { x: -4 }} transition={{ type: "spring", ...springs.crisp }}>
            Learn More
          </motion.span>
          <motion.span animate={isHovered ? { x: 0 } : { x: -2 }} transition={{ type: "spring", ...springs.crisp }}>
            <ArrowRight size={13} />
          </motion.span>
        </Link>
        <motion.div
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.9 }}
          transition={{ type: "spring", ...springs.crisp }}
          className="origin-left"
        >
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase font-bold px-3 py-1.5 rounded-sm bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#F5D073] transition-colors duration-200"
          >
            Quote This
          </Link>
        </motion.div>
      </div>

      {/* Bottom border — wipe in */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, #D4AF37, rgba(212,175,55,0.2))",
          transformOrigin: "0% 50%",
        }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: ease.out }}
      />
    </motion.div>
  );
}
