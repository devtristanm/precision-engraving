"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { ease, duration, springs, stagger } from "@/lib/animation";

const stats = [
  { value: "10K+", label: "Pieces Engraved" },
  { value: "500+", label: "Happy Clients" },
  { value: "15+", label: "Years Experience" },
  { value: "99%", label: "Satisfaction Rate" },
];

const reviewAvatars = ["JW", "RC", "SM", "TD", "MT"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();

  // ── Scroll-linked parallax ──────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  // ── Mouse-tracked ambient light ─────────────────────────────────────────────
  const rawMouseX = useMotionValue(0.5);
  const rawMouseY = useMotionValue(0.5);
  const mouseX = useSpring(rawMouseX, { stiffness: 25, damping: 25, mass: 1.5 });
  const mouseY = useSpring(rawMouseY, { stiffness: 25, damping: 25, mass: 1.5 });

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (shouldReduce) return;
    const move = (e: MouseEvent) => {
      rawMouseX.set(e.clientX / window.innerWidth);
      rawMouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [rawMouseX, rawMouseY, shouldReduce]);

  const glowX = useTransform(mouseX, [0, 1], ["30%", "70%"]);
  const glowY = useTransform(mouseY, [0, 1], ["20%", "60%"]);

  // ── Floating geometry parallax layers ──────────────────────────────────────
  const geoX1 = useTransform(mouseX, [0, 1], [-20, 20]);
  const geoY1 = useTransform(mouseY, [0, 1], [-15, 15]);
  const geoX2 = useTransform(mouseX, [0, 1], [15, -15]);
  const geoY2 = useTransform(mouseY, [0, 1], [10, -10]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0B0B0B]"
    >
      {/* ── Depth: background layer (slowest) ───────────────────────────── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={shouldReduce ? {} : { scale: heroScale }}
        aria-hidden="true"
      >
        {/* Mouse-tracking radial light */}
        <motion.div
          className="absolute inset-0"
          style={
            shouldReduce
              ? {}
              : {
                  background: `radial-gradient(ellipse 70% 60% at 50% 20%, rgba(212,175,55,0.08) 0%, transparent 65%)`,
                }
          }
        />
        {/* Dynamic glow follows cursor */}
        {mounted && !shouldReduce && (
          <motion.div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 50% 40% at ${glowX.get()} ${glowY.get()}, rgba(212,175,55,0.055) 0%, transparent 60%)`,
            }}
          />
        )}
      </motion.div>

      {/* ── Floating geometry — layer 1 (slow) ─────────────────────────── */}
      <motion.div
        className="absolute top-[12%] left-[8%] pointer-events-none opacity-[0.04]"
        style={shouldReduce ? {} : { x: geoX1, y: geoY1 }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 160 160" fill="none" className="w-40 h-40">
          <polygon points="80,8 152,44 152,116 80,152 8,116 8,44" stroke="#D4AF37" strokeWidth="1" fill="none" />
          <polygon points="80,28 132,56 132,104 80,132 28,104 28,56" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
          <circle cx="80" cy="80" r="20" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
        </svg>
      </motion.div>

      {/* ── Floating geometry — layer 2 (medium) ───────────────────────── */}
      <motion.div
        className="absolute top-[18%] right-[7%] pointer-events-none opacity-[0.03]"
        style={shouldReduce ? {} : { x: geoX2, y: geoY2 }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-28 h-28">
          <circle cx="50" cy="50" r="45" stroke="#D4AF37" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="30" stroke="#D4AF37" strokeWidth="0.4" />
          <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" stroke="#D4AF37" strokeWidth="0.4" fill="none" />
        </svg>
      </motion.div>

      {/* ── Bottom-left geo ──────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-[15%] left-[5%] pointer-events-none opacity-[0.03]"
        animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 80" fill="none" className="w-20 h-20">
          <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" stroke="#D4AF37" strokeWidth="1" fill="none" />
          <circle cx="40" cy="40" r="4" fill="#D4AF37" />
        </svg>
      </motion.div>

      {/* ── Horizontal accent lines ─────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
          style={{ top: "35%", left: 0, right: 0 }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.8, ease: ease.out, delay: 0.8 }}
        />
        <motion.div
          className="absolute h-px bg-gradient-to-r from-transparent via-[#D4AF37]/[0.06] to-transparent"
          style={{ bottom: "30%", left: 0, right: 0 }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.8, ease: ease.out, delay: 1 }}
        />
      </div>

      {/* ── Main content — scroll-linked ────────────────────────────────── */}
      <motion.div
        className="relative z-10 text-center max-w-6xl mx-auto px-6 lg:px-8"
        style={shouldReduce ? {} : { y: heroY, opacity: heroOpacity }}
      >
        {/* Eyebrow label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.slow, delay: 0.1, ease: ease.out }}
        >
          <motion.div
            className="h-px bg-[#D4AF37]"
            initial={{ scaleX: 0, originX: 1 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: duration.medium, ease: ease.out, delay: 0.3 }}
            style={{ width: 40 }}
          />
          <motion.span
            className="text-[#D4AF37] text-xs tracking-[0.45em] uppercase font-medium"
            initial={{ opacity: 0, letterSpacing: "0.7em" }}
            animate={{ opacity: 1, letterSpacing: "0.45em" }}
            transition={{ duration: duration.slow, ease: ease.out, delay: 0.4 }}
          >
            Premium Custom Engraving
          </motion.span>
          <motion.div
            className="h-px bg-[#D4AF37]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: duration.medium, ease: ease.out, delay: 0.35 }}
            style={{ width: 40 }}
          />
        </motion.div>

        {/* ── Headline — word-by-word clip reveal ─────────────────────── */}
        <div className="mb-3">
          <h1 className="font-[var(--font-heading)] text-[clamp(3.2rem,10vw,9rem)] font-bold text-[#F8F8F8] leading-[0.88] tracking-tight">
            {["Precision", "Engraving."].map((word, wi) => (
              <span
                key={wi}
                className="inline-block overflow-hidden"
                style={{ verticalAlign: "bottom" }}
              >
                <motion.span
                  className={`inline-block ${wi === 1 ? "gold-gradient-text italic" : ""}`}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 20,
                    mass: 0.8,
                    delay: 0.5 + wi * 0.13,
                  }}
                >
                  {word}
                  {wi === 0 ? "\u00A0" : ""}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <div className="mb-10">
          <h1 className="font-[var(--font-heading)] text-[clamp(3.2rem,10vw,9rem)] font-bold text-[#F8F8F8] leading-[0.88] tracking-tight">
            {["Crafted", "to", "Last."].map((word, wi) => (
              <span
                key={wi}
                className="inline-block overflow-hidden"
                style={{ verticalAlign: "bottom" }}
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 20,
                    mass: 0.8,
                    delay: 0.76 + wi * 0.1,
                  }}
                >
                  {word}
                  {wi < 2 ? "\u00A0" : ""}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* ── Subheading — blur-in ─────────────────────────────────────── */}
        <motion.p
          className="text-[#9A9A9A] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8"
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: duration.cinematic, ease: ease.out, delay: 1.1 }}
        >
          Custom golf club, firearm component, trophy, and luxury product
          engraving — where artistry meets engineering precision.
        </motion.p>

        {/* ── Social proof strip ───────────────────────────────────────── */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.slow, ease: ease.out, delay: 1.25 }}
        >
          {/* Stacked avatars */}
          <div className="flex -space-x-2.5">
            {reviewAvatars.map((initials, i) => (
              <motion.div
                key={initials}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B7A20] border-2 border-[#0B0B0B] flex items-center justify-center flex-shrink-0"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + i * 0.07, type: "spring", stiffness: 120, damping: 18 }}
              >
                <span className="text-[#0B0B0B] text-[8px] font-bold leading-none">{initials}</span>
              </motion.div>
            ))}
          </div>
          {/* Stars */}
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 12 12"
                fill="#D4AF37"
                className="w-3 h-3"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.35 + i * 0.05, type: "spring", stiffness: 200, damping: 14 }}
              >
                <path d="M6 1l1.4 2.8 3.1.5-2.3 2.2.5 3.1L6 8.2l-2.7 1.4.5-3.1L1.5 4.3l3.1-.5z" />
              </motion.svg>
            ))}
          </div>
          <motion.span
            className="text-[#9A9A9A] text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.5 }}
          >
            <span className="text-[#F8F8F8] font-semibold">4.9</span>
            {" "}from 500+ verified clients
          </motion.span>
        </motion.div>

        {/* ── CTAs ─────────────────────────────────────────────────────── */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: duration.slow, ease: ease.out, delay: 1.3 }}
        >
          <MagneticButton
            className="group relative overflow-hidden px-9 py-4 text-sm tracking-widest uppercase font-semibold text-[#0B0B0B] bg-[#D4AF37] rounded-sm min-w-[200px] justify-center transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.45)]"
            onClick={() => (window.location.href = "/quote")}
          >
            <motion.span
              className="absolute inset-0 bg-[#F5D073]"
              initial={{ x: "-100%", skewX: "-8deg" }}
              whileHover={{ x: "0%", skewX: "0deg" }}
              transition={{ duration: duration.normal, ease: ease.out }}
            />
            <span className="relative flex items-center gap-2">
              Get a Quote
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", ...springs.crisp }}
              >
                <ArrowRight size={15} />
              </motion.span>
            </span>
          </MagneticButton>

          <MagneticButton
            className="group relative flex items-center gap-3 px-9 py-4 text-sm tracking-widest uppercase font-semibold text-[#F8F8F8] border border-white/15 rounded-sm hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-all duration-400 min-w-[200px] justify-center overflow-hidden"
            onClick={() => (window.location.href = "/gallery")}
          >
            {/* Shimmer sweep */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -skew-x-12"
              initial={{ x: "-120%" }}
              whileHover={{ x: "120%" }}
              transition={{ duration: 0.7, ease: ease.out }}
            />
            <span className="relative">View Gallery</span>
            <motion.span
              className="relative"
              initial={{ x: 0, opacity: 0.5 }}
              whileHover={{ x: 3, opacity: 1 }}
              transition={{ type: "spring", ...springs.crisp }}
            >
              <ArrowRight size={15} />
            </motion.span>
          </MagneticButton>
        </motion.div>

        {/* ── Stats ────────────────────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 max-w-3xl mx-auto mb-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { delayChildren: 1.7, staggerChildren: stagger.default },
            },
          }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="text-center"
              variants={{
                hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { type: "spring", ...springs.gentle },
                },
              }}
            >
              <div className="font-[var(--font-heading)] text-2xl md:text-3xl font-bold gold-gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-[#9A9A9A] text-xs tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Delivery promise note ──────────────────────────────────── */}
        <motion.div
          className="flex items-center justify-center gap-2 text-xs text-[#9A9A9A]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 0.6 }}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7CB87C] flex-shrink-0" />
          Quotes answered within 24 hours · Free digital proof on every order · Fully insured returns
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ─────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.slow, delay: 2, ease: ease.out }}
      >
        <motion.span
          className="text-[#9A9A9A] text-[10px] tracking-[0.5em] uppercase"
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
        >
          <ChevronDown size={18} className="text-[#D4AF37]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
