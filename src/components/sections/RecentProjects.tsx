"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs } from "@/lib/animation";

const projects = [
  {
    id: 1,
    category: "Golf",
    title: "Scotty Cameron Newport 2",
    client: "PGA Club Pro, Texas",
    deliveredIn: "6 days",
    description: "Family crest with 24k gold fill. Engraved on face, cavity back, and shaft band.",
    tag: "Most Popular",
    tagColor: "#D4AF37",
    palette: { bg: "#1a1410", accent: "#D4AF37", pattern: "hexagonal" },
  },
  {
    id: 2,
    category: "Corporate",
    title: "Executive Gift — Batch 150",
    client: "Fortune 500 Tech Co.",
    deliveredIn: "12 days",
    description: "Sterling silver card holders, all engraved with company wordmark and recipient initials.",
    tag: "High Volume",
    tagColor: "#C0C0C0",
    palette: { bg: "#141418", accent: "#C0C0C0", pattern: "crosshatch" },
  },
  {
    id: 3,
    category: "Firearms",
    title: "Springfield 1911 Slide",
    client: "Private Collector, Arizona",
    deliveredIn: "9 days",
    description: "Victorian floral scroll covering full slide, frame rail, and dust cover. Antiqued finish.",
    tag: "Premium Work",
    tagColor: "#8BA3C0",
    palette: { bg: "#0f1419", accent: "#8BA3C0", pattern: "floral" },
  },
  {
    id: 4,
    category: "Golf",
    title: "Vokey SM9 Wedge Set",
    client: "Golf Course Pro Shop, Florida",
    deliveredIn: "5 days",
    description: "Player name and handicap on each club. Course logo on pitching wedge.",
    tag: "Rush Order",
    tagColor: "#D4AF37",
    palette: { bg: "#141a10", accent: "#7CB87C", pattern: "precision" },
  },
  {
    id: 5,
    category: "Trophies",
    title: "Annual Championship Series",
    client: "Southwest Amateur Golf Assn.",
    deliveredIn: "8 days",
    description: "48-piece trophy run with custom award plates and perpetual nameplate installation.",
    tag: "Batch Order",
    tagColor: "#D4AF37",
    palette: { bg: "#1a1510", accent: "#D4AF37", pattern: "trophy" },
  },
];

export function RecentProjects() {
  return (
    <section className="relative py-32 bg-[#0B0B0B]" id="recent-projects">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <AnimatedLabel text="Recent Work" className="mb-6" delay={0} />
            <AnimatedText
              text="Projects Shipped This Month"
              variant="skew"
              className="font-[var(--font-heading)] text-[clamp(2.2rem,5vw,4rem)] font-bold text-[#F8F8F8] leading-tight"
              delay={0.1}
            />
          </div>
          <ScrollReveal variant="slideLeft" delay={0.2}>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-[#D4AF37] text-xs tracking-widest uppercase font-medium group"
            >
              <span>Full Gallery</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={13} />
              </motion.span>
            </Link>
          </ScrollReveal>
        </div>

        {/* Project cards — horizontal scroll on mobile, grid on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.slice(0, 3).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {projects.slice(3).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + 3} />
          ))}
        </div>

        {/* Quote CTA inline */}
        <ScrollReveal variant="blurSlide" delay={0.2} className="mt-14">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <p className="text-[#9A9A9A] text-sm">
              Have a similar project in mind?
            </p>
            <Link
              href="/quote"
              className="group inline-flex items-center gap-2 text-[#D4AF37] text-xs tracking-widest uppercase font-semibold border-b border-[#D4AF37]/30 hover:border-[#D4AF37] pb-px transition-colors duration-300"
            >
              Get a Quote in 2 Minutes
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="group relative overflow-hidden rounded-sm border border-white/[0.05] cursor-default"
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ type: "spring", stiffness: 80, damping: 20, delay: index * 0.07 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.008 }}
    >
      {/* Visual area */}
      <div
        className="relative h-44 overflow-hidden"
        style={{ backgroundColor: project.palette.bg }}
      >
        {/* Engraving pattern illustration */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-10"
          animate={{ scale: hovered ? 1.1 : 1 }}
          transition={{ duration: 0.6, ease: ease.out }}
        >
          <EngravePattern type={project.palette.pattern} color={project.palette.accent} />
        </motion.div>

        {/* Gradient */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.5) 100%)" }}
        />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-sm font-medium"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
              border: `1px solid ${project.palette.accent}30`,
              color: project.palette.accent,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Tag */}
        {project.tag && (
          <div className="absolute top-4 right-4">
            <span
              className="text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-sm font-semibold"
              style={{
                background: `${project.tagColor}18`,
                border: `1px solid ${project.tagColor}40`,
                color: project.tagColor,
              }}
            >
              {project.tag}
            </span>
          </div>
        )}

        {/* Delivered in badge — appears on hover */}
        <motion.div
          className="absolute bottom-4 right-4"
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
          transition={{ duration: duration.fast }}
        >
          <span className="text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-sm bg-[#D4AF37]/90 text-[#0B0B0B] font-bold">
            Delivered in {project.deliveredIn}
          </span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5 bg-[#151515]">
        <h4 className="font-[var(--font-heading)] text-base font-semibold text-[#F8F8F8] mb-1 group-hover:text-[#D4AF37] transition-colors duration-300">
          {project.title}
        </h4>
        <p className="text-[#9A9A9A] text-xs mb-3">{project.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-[#9A9A9A] text-[10px] tracking-wider uppercase">
            {project.client}
          </span>
          <motion.div
            className="text-[#D4AF37] flex items-center gap-1 text-[10px] tracking-widest uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            Quote similar
            <ArrowRight size={10} />
          </motion.div>
        </div>
      </div>

      {/* Bottom accent line — wipe in on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, ${project.palette.accent}, transparent)`,
          transformOrigin: "0% 50%",
        }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: ease.out }}
      />
    </motion.div>
  );
}

function EngravePattern({ type, color }: { type: string; color: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full max-w-[200px]">
      <circle cx="100" cy="100" r="80" stroke={color} strokeWidth="1" />
      <circle cx="100" cy="100" r="60" stroke={color} strokeWidth="0.5" />
      <circle cx="100" cy="100" r="40" stroke={color} strokeWidth="0.5" />
      <circle cx="100" cy="100" r="20" stroke={color} strokeWidth="0.8" />
      <polygon points="100,20 180,60 180,140 100,180 20,140 20,60" fill="none" stroke={color} strokeWidth="0.5" />
      <line x1="20" y1="100" x2="180" y2="100" stroke={color} strokeWidth="0.4" strokeDasharray="3 5" />
      <line x1="100" y1="20" x2="100" y2="180" stroke={color} strokeWidth="0.4" strokeDasharray="3 5" />
      <circle cx="100" cy="100" r="6" fill={color} opacity="0.6" />
    </svg>
  );
}
