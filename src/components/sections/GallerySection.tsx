"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ZoomIn } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs, stagger } from "@/lib/animation";

const categories = ["All", "Golf", "Firearms", "Trophies", "Corporate"];

const galleryItems = [
  { id: 1, category: "Golf", title: "Custom Putter Engraving", description: "Titleist Scotty Cameron with family crest", aspect: "tall", color: "#1a1410", accent: "#D4AF37" },
  { id: 2, category: "Firearms", title: "1911 Slide Engraving", description: "Floral scroll pattern with custom text", aspect: "square", color: "#0f1419", accent: "#8B9DC3" },
  { id: 3, category: "Golf", title: "Wedge Set Personalization", description: "Vokey SM9 wedge set with player initials", aspect: "wide", color: "#141a10", accent: "#7CB87C" },
  { id: 4, category: "Trophies", title: "Championship Trophy", description: "Corporate golf championship award 2024", aspect: "tall", color: "#1a1510", accent: "#D4AF37" },
  { id: 5, category: "Corporate", title: "Executive Gift Set", description: "Personalized silver money clip & pen", aspect: "square", color: "#0f1418", accent: "#C0C0C0" },
  { id: 6, category: "Golf", title: "Iron Set Personalization", description: "TaylorMade P770 custom engraving", aspect: "square", color: "#181410", accent: "#D4AF37" },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = galleryItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section className="relative py-32 bg-[#0B0B0B]" id="gallery">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <AnimatedLabel text="Portfolio" className="mb-6" delay={0} />
            <AnimatedText
              text="Our Finest Work"
              variant="skew"
              className="font-[var(--font-heading)] text-[clamp(2.5rem,6vw,5rem)] font-bold text-[#F8F8F8] leading-tight"
              delay={0.1}
            />
          </div>

          <ScrollReveal variant="slideLeft" delay={0.2}>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 text-[#D4AF37] text-sm tracking-widest uppercase font-medium"
            >
              <span className="relative">
                View Full Gallery
                <motion.span
                  className="absolute bottom-0 left-0 h-px bg-[#D4AF37] w-full"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3, ease: ease.out }}
                  style={{ bottom: -2 }}
                />
              </span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={14} />
              </motion.span>
            </Link>
          </ScrollReveal>
        </div>

        {/* Category filters */}
        <ScrollReveal variant="blurSlide" delay={0.1} className="mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="relative px-5 py-2 text-xs tracking-widest uppercase font-medium rounded-sm overflow-hidden"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, type: "spring", ...springs.gentle }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Background layer */}
                <motion.span
                  className="absolute inset-0 rounded-[inherit]"
                  animate={{
                    backgroundColor: activeCategory === cat
                      ? "#D4AF37"
                      : "rgba(255,255,255,0.03)",
                    borderColor: activeCategory === cat
                      ? "#D4AF37"
                      : "rgba(255,255,255,0.1)",
                  }}
                  transition={{ duration: duration.normal, ease: ease.out }}
                  style={{ border: "1px solid" }}
                />
                {/* Label */}
                <motion.span
                  className="relative"
                  animate={{
                    color: activeCategory === cat ? "#0B0B0B" : "#9A9A9A",
                  }}
                  transition={{ duration: duration.fast }}
                >
                  {cat}
                </motion.span>
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Gallery grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function GalleryCard({
  item,
  index,
}: {
  item: (typeof galleryItems)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // 3D tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotX = useSpring(rotateX, { stiffness: 180, damping: 28, mass: 0.4 });
  const springRotY = useSpring(rotateY, { stiffness: 180, damping: 28, mass: 0.4 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rotateY.set((px - 0.5) * 10);
      rotateX.set((0.5 - py) * 10);
    },
    [rotateX, rotateY]
  );

  const handleLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    setHovered(false);
  }, [rotateX, rotateY]);

  const heightClass =
    item.aspect === "tall"
      ? "row-span-2"
      : item.aspect === "wide"
      ? "col-span-2"
      : "";

  return (
    <motion.div
      layout
      className={`relative overflow-hidden rounded-sm cursor-pointer ${heightClass}`}
      style={{
        minHeight: item.aspect === "tall" ? "380px" : "180px",
        rotateX: springRotX,
        rotateY: springRotY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.88, filter: "blur(8px)" }}
      transition={{
        type: "spring",
        stiffness: 90,
        damping: 20,
        delay: index * 0.05,
      }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
    >
      {/* Background with parallax image layer */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: item.color }}
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.6, ease: ease.out }}
      >
        {/* Engraving pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.15]">
          <svg viewBox="0 0 200 200" fill="none" className="w-3/4 h-3/4 max-w-[180px]">
            <circle cx="100" cy="100" r="80" stroke={item.accent} strokeWidth="1" />
            <circle cx="100" cy="100" r="60" stroke={item.accent} strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" stroke={item.accent} strokeWidth="0.5" />
            <polygon points="100,20 180,60 180,140 100,180 20,140 20,60" fill="none" stroke={item.accent} strokeWidth="0.5" />
            <circle cx="100" cy="100" r="6" fill={item.accent} opacity="0.6" />
            <line x1="20" y1="100" x2="180" y2="100" stroke={item.accent} strokeWidth="0.4" strokeDasharray="2 4" />
            <line x1="100" y1="20" x2="100" y2="180" stroke={item.accent} strokeWidth="0.4" strokeDasharray="2 4" />
          </svg>
        </div>

        {/* Base gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.15) 0%, transparent 50%, rgba(0,0,0,0.4) 100%)" }} />

        {/* Shimmer sweep on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(135deg, transparent 30%, rgba(212,175,55,0.06) 50%, transparent 70%)" }}
          animate={hovered ? { x: ["−100%", "100%"] } : { x: "0%" }}
          transition={{ duration: 0.8, ease: ease.out }}
        />
      </motion.div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-black/50"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: ease.out }}
      />

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-4"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
        transition={{ type: "spring", ...springs.snappy }}
      >
        <motion.div
          className="p-3 rounded-sm"
          style={{
            background: "rgba(11,11,11,0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(212,175,55,0.15)",
          }}
        >
          <div className="text-xs tracking-widest uppercase mb-1" style={{ color: item.accent }}>
            {item.category}
          </div>
          <h4 className="font-[var(--font-heading)] text-sm font-semibold text-[#F8F8F8] mb-0.5">
            {item.title}
          </h4>
          <p className="text-[#9A9A9A] text-xs">{item.description}</p>
        </motion.div>
      </motion.div>

      {/* Zoom icon — spring pop in */}
      <motion.div
        className="absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-sm flex items-center justify-center border border-white/10"
        style={{ background: "rgba(0,0,0,0.5)" }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={hovered ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
        transition={{ type: "spring", ...springs.crisp }}
      >
        <ZoomIn size={13} className="text-[#D4AF37]" />
      </motion.div>

      {/* Category badge — always visible */}
      <motion.div
        className="absolute top-3 left-3"
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span
          className="text-xs tracking-widest uppercase px-2 py-1 rounded-sm backdrop-blur-sm border border-white/10"
          style={{ background: "rgba(0,0,0,0.4)", color: item.accent }}
        >
          {item.category}
        </span>
      </motion.div>

      {/* Corner highlight on hover */}
      <motion.div
        className="absolute top-0 left-0 w-px h-0"
        style={{ background: item.accent }}
        animate={{ height: hovered ? "30%" : 0 }}
        transition={{ duration: 0.4, ease: ease.out }}
      />
      <motion.div
        className="absolute top-0 left-0 h-px w-0"
        style={{ background: item.accent }}
        animate={{ width: hovered ? "30%" : 0 }}
        transition={{ duration: 0.4, ease: ease.out }}
      />
    </motion.div>
  );
}
