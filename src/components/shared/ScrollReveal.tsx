"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { ease, duration, springs, stagger as staggerConfig } from "@/lib/animation";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Animation preset */
  variant?: "blurSlide" | "clipReveal" | "depth" | "scale" | "fade" | "slideLeft" | "slideRight";
  once?: boolean;
  threshold?: number;
}

// ─── Variant definitions ──────────────────────────────────────────────────────

const variants = {
  blurSlide: {
    hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  clipReveal: {
    hidden: {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      opacity: 0,
    },
    visible: {
      clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
      opacity: 1,
    },
  },
  depth: {
    hidden: {
      opacity: 0,
      y: 60,
      rotateX: 12,
      transformPerspective: 1200,
      transformOrigin: "50% 100%",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transformPerspective: 1200,
      transformOrigin: "50% 100%",
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.9, filter: "blur(6px)" },
    visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 60, filter: "blur(6px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
  slideRight: {
    hidden: { opacity: 0, x: -60, filter: "blur(6px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
} as const;

// ─── Transition configs per variant ──────────────────────────────────────────

const transitions: Record<keyof typeof variants, object> = {
  blurSlide: { type: "spring", ...springs.gentle },
  clipReveal: { duration: duration.medium, ease: ease.sharp },
  depth: { type: "spring", ...springs.gentle },
  scale: { type: "spring", ...springs.default },
  fade: { duration: duration.slow, ease: ease.out },
  slideLeft: { type: "spring", ...springs.gentle },
  slideRight: { type: "spring", ...springs.gentle },
};

// ─── Main component ───────────────────────────────────────────────────────────

export function ScrollReveal({
  children,
  className,
  delay = 0,
  variant = "blurSlide",
  once = true,
  threshold = 0.15,
  // Legacy compat
  direction,
}: ScrollRevealProps & { direction?: "up" | "down" | "left" | "right" | "none" }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once, amount: threshold });

  // Map legacy direction prop to variant
  const resolvedVariant =
    direction === "left"
      ? "slideLeft"
      : direction === "right"
      ? "slideRight"
      : direction === "none"
      ? "fade"
      : variant;

  if (shouldReduceMotion) {
    return <div ref={ref} className={cn(className)}>{children}</div>;
  }

  const v = variants[resolvedVariant as keyof typeof variants] ?? variants.blurSlide;
  const t = transitions[resolvedVariant as keyof typeof transitions] ?? transitions.blurSlide;

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={v}
      transition={{ ...t, delay }}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger container ────────────────────────────────────────────────────────

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  threshold?: number;
  once?: boolean;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = staggerConfig.default,
  delayChildren = 0,
  threshold = 0.1,
  once = true,
}: StaggerContainerProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: threshold });

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren: staggerDelay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger item ─────────────────────────────────────────────────────────────

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={
        shouldReduceMotion
          ? { hidden: {}, visible: {} }
          : {
              hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { type: "spring", ...springs.gentle },
              },
            }
      }
    >
      {children}
    </motion.div>
  );
}
