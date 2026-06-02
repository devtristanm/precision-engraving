"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText } from "@/components/shared/AnimatedText";
import Link from "next/link";

const categories = ["All", "Golf", "Firearms", "Trophies", "Corporate", "Custom"];

const galleryItems = [
  { id: 1, category: "Golf", title: "Scotty Cameron Putter", description: "Custom family crest with 24k gold fill on Scotty Cameron Newport 2", tags: ["Putter", "Gold Fill", "Custom Crest"], color: "#1a1410", accent: "#D4AF37", size: "tall" },
  { id: 2, category: "Firearms", title: "Colt 1911 Slide", description: "Floral scroll pattern with oak leaf border on stainless steel slide", tags: ["Pistol", "Scroll Work", "Stainless"], color: "#0f1419", accent: "#8BA3C0", size: "square" },
  { id: 3, category: "Golf", title: "Titleist Vokey Wedge Set", description: "Player initials and handicap notation on SM9 wedge set", tags: ["Wedge", "Initials", "Set Work"], color: "#141a10", accent: "#7CB87C", size: "wide" },
  { id: 4, category: "Trophies", title: "Championship Trophy", description: "Annual corporate golf championship trophy with 47 name plates", tags: ["Trophy", "Corporate", "Perpetual"], color: "#1a1510", accent: "#D4AF37", size: "tall" },
  { id: 5, category: "Corporate", title: "Executive Gift Set", description: "Sterling silver money clip and ballpoint pen with monogram", tags: ["Corporate", "Silver", "Monogram"], color: "#0f1418", accent: "#C0C0C0", size: "square" },
  { id: 6, category: "Golf", title: "TaylorMade Iron Set", description: "Full P770 iron set with player name and bag tag", tags: ["Irons", "Set Work", "Bag Tag"], color: "#181410", accent: "#D4AF37", size: "square" },
  { id: 7, category: "Custom", title: "Damascus Hunting Knife", description: "Fine portrait of trophy whitetail on damascus blade flat", tags: ["Knife", "Portrait", "Damascus"], color: "#101a15", accent: "#7CB87C", size: "wide" },
  { id: 8, category: "Firearms", title: "Ruger Vaquero Revolver", description: "Victorian-era floral engraving on cylinder, frame, and barrel", tags: ["Revolver", "Victorian", "Floral"], color: "#0f1419", accent: "#8BA3C0", size: "square" },
  { id: 9, category: "Corporate", title: "Award Plaques — Batch 50", description: "Annual employee recognition award series for Fortune 500 client", tags: ["Plaque", "Batch", "Recognition"], color: "#151510", accent: "#D4AF37", size: "square" },
  { id: 10, category: "Golf", title: "Odyssey Putter", description: "Custom skull and roses motif with players name on 7S putter", tags: ["Putter", "Artwork", "Custom"], color: "#1a1010", accent: "#D4AF37", size: "tall" },
  { id: 11, category: "Custom", title: "Watch Case Monogram", description: "Three-letter script monogram on 18k yellow gold pocket watch", tags: ["Watch", "Gold", "Script"], color: "#1a1508", accent: "#E8C84A", size: "square" },
  { id: 12, category: "Trophies", title: "Crystal Golf Award", description: "Laser-etched golf course aerial map on crystal block", tags: ["Crystal", "Laser", "Golf"], color: "#0f1520", accent: "#7BAFD4", size: "square" },
];

export function GalleryPageContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<(typeof galleryItems)[0] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = galleryItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const openLightbox = useCallback((item: (typeof galleryItems)[0], index: number) => {
    setLightboxItem(item);
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxItem(null);
    document.body.style.overflow = "";
  }, []);

  const nextLightbox = useCallback(() => {
    const newIndex = (lightboxIndex + 1) % filtered.length;
    setLightboxIndex(newIndex);
    setLightboxItem(filtered[newIndex]);
  }, [lightboxIndex, filtered]);

  const prevLightbox = useCallback(() => {
    const newIndex = (lightboxIndex - 1 + filtered.length) % filtered.length;
    setLightboxIndex(newIndex);
    setLightboxItem(filtered[newIndex]);
  }, [lightboxIndex, filtered]);

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Hero */}
      <section className="relative pt-40 pb-16 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
          <ScrollReveal direction="up">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium">
                Portfolio
              </span>
              <div className="h-px w-8 bg-[#D4AF37]" />
            </div>
          </ScrollReveal>
          <AnimatedText
            text="Our Finest Work"
            as="h1"
            className="font-[var(--font-heading)] text-[clamp(3rem,8vw,7rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
            delay={0.1}
          />
          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-[#9A9A9A] text-lg max-w-xl mx-auto">
              Each piece in our gallery represents the highest standard of
              engraving craftsmanship.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-16 z-20 bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-white/[0.05] py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-5 py-2 text-xs tracking-widest uppercase font-medium rounded-sm border transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[#D4AF37] text-[#0B0B0B] border-[#D4AF37]"
                    : "text-[#9A9A9A] border-white/10 hover:border-[#D4AF37]/30 hover:text-[#F8F8F8]"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  className="break-inside-avoid mb-4"
                >
                  <GalleryCard
                    item={item}
                    onOpen={() => openLightbox(item, i)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="text-[#9A9A9A]">No items in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/[0.05]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <AnimatedText
              text="Love What You See?"
              className="font-[var(--font-heading)] text-[clamp(2rem,5vw,4rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
            />
            <p className="text-[#9A9A9A] text-lg mb-10 max-w-xl mx-auto">
              Start your custom engraving project today. Get a free quote and
              see your vision come to life.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
            >
              Start Your Project
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-4xl w-full bg-[#151515] rounded-sm overflow-hidden border border-white/10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image area */}
              <div
                className="relative aspect-video flex items-center justify-center"
                style={{ backgroundColor: lightboxItem.color }}
              >
                <div className="opacity-20">
                  <svg viewBox="0 0 300 200" fill="none" className="w-64 h-64">
                    <circle cx="150" cy="100" r="80" stroke={lightboxItem.accent} strokeWidth="1" />
                    <circle cx="150" cy="100" r="60" stroke={lightboxItem.accent} strokeWidth="0.5" />
                    <circle cx="150" cy="100" r="40" stroke={lightboxItem.accent} strokeWidth="0.5" />
                    <polygon
                      points="150,30 220,65 220,135 150,170 80,135 80,65"
                      fill="none"
                      stroke={lightboxItem.accent}
                      strokeWidth="0.5"
                    />
                    <circle cx="150" cy="100" r="8" fill={lightboxItem.accent} opacity="0.5" />
                    <line x1="70" y1="100" x2="230" y2="100" stroke={lightboxItem.accent} strokeWidth="0.5" strokeDasharray="3 3" />
                    <line x1="150" y1="20" x2="150" y2="180" stroke={lightboxItem.accent} strokeWidth="0.5" strokeDasharray="3 3" />
                  </svg>
                </div>
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(21,21,21,0.9))" }} />
                
                {/* Nav arrows */}
                <button
                  onClick={prevLightbox}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={nextLightbox}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-xs tracking-widest uppercase px-3 py-1 rounded-sm bg-black/50 backdrop-blur border border-white/10" style={{ color: lightboxItem.accent }}>
                    {lightboxItem.category}
                  </span>
                </div>

                {/* Close */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-[var(--font-heading)] text-xl font-bold text-[#F8F8F8] mb-2">
                  {lightboxItem.title}
                </h3>
                <p className="text-[#9A9A9A] text-sm mb-4">{lightboxItem.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {lightboxItem.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 border border-white/10 text-[#9A9A9A] rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/quote"
                  onClick={closeLightbox}
                  className="inline-flex items-center gap-2 text-sm tracking-widest uppercase font-semibold px-6 py-3 bg-[#D4AF37] text-[#0B0B0B] rounded-sm hover:bg-[#F5D073] transition-colors"
                >
                  Quote Similar Work
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GalleryCard({
  item,
  onOpen,
}: {
  item: (typeof galleryItems)[0];
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const aspectClass =
    item.size === "tall"
      ? "aspect-[3/4]"
      : item.size === "wide"
      ? "aspect-[16/9]"
      : "aspect-square";

  return (
    <motion.div
      className={`relative overflow-hidden rounded-sm cursor-pointer ${aspectClass}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onOpen}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 transition-transform duration-700"
        style={{
          backgroundColor: item.color,
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
      >
        {/* Pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-15">
          <svg viewBox="0 0 200 200" fill="none" className="w-3/4 h-3/4 max-w-[160px]">
            <circle cx="100" cy="100" r="80" stroke={item.accent} strokeWidth="1" />
            <circle cx="100" cy="100" r="55" stroke={item.accent} strokeWidth="0.5" />
            <circle cx="100" cy="100" r="30" stroke={item.accent} strokeWidth="0.5" />
            <polygon points="100,20 180,60 180,140 100,180 20,140 20,60" fill="none" stroke={item.accent} strokeWidth="0.5" />
            <circle cx="100" cy="100" r="6" fill={item.accent} opacity="0.7" />
            <line x1="20" y1="100" x2="180" y2="100" stroke={item.accent} strokeWidth="0.4" strokeDasharray="2 4" />
            <line x1="100" y1="20" x2="100" y2="180" stroke={item.accent} strokeWidth="0.4" strokeDasharray="2 4" />
          </svg>
        </div>

        {/* Gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.2) 0%, transparent 50%, rgba(0,0,0,0.4) 100%)" }} />
        
        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 bg-black/40"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-4"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-black/70 backdrop-blur-sm border border-white/10 rounded-sm p-3">
          <div className="text-xs tracking-widest uppercase mb-1" style={{ color: item.accent }}>
            {item.category}
          </div>
          <h4 className="text-sm font-semibold text-[#F8F8F8]">{item.title}</h4>
          <p className="text-xs text-[#9A9A9A] mt-1 line-clamp-2">{item.description}</p>
        </div>
      </motion.div>

      {/* Zoom icon */}
      <motion.div
        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center"
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
        transition={{ duration: 0.2 }}
      >
        <ZoomIn size={13} className="text-[#D4AF37]" />
      </motion.div>

      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <span className="text-xs tracking-widest uppercase px-2 py-1 rounded-sm bg-black/40 backdrop-blur border border-white/10" style={{ color: item.accent }}>
          {item.category}
        </span>
      </div>
    </motion.div>
  );
}

