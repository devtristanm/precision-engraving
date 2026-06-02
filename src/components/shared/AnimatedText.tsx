"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { ease, duration, springs } from "@/lib/animation";

// ─── Word-level animated heading ──────────────────────────────────────────────

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  /** Animation style */
  variant?: "slide" | "blur" | "clip" | "skew";
}

const wordVariants = {
  slide: {
    hidden: { y: "110%", opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
        mass: 0.6,
        delay: i * 0.06,
      },
    }),
  },
  blur: {
    hidden: { opacity: 0, y: 30, filter: "blur(12px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: duration.slow,
        ease: ease.out,
        delay: i * 0.07,
      },
    }),
  },
  clip: {
    hidden: {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      opacity: 0,
    },
    visible: (i: number) => ({
      clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
      opacity: 1,
      transition: {
        duration: duration.medium,
        ease: ease.sharp,
        delay: i * 0.055,
      },
    }),
  },
  skew: {
    hidden: { opacity: 0, y: "120%", skewY: 8 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 18,
        mass: 0.7,
        delay: i * 0.065,
      },
    }),
  },
};

export function AnimatedText({
  text,
  className,
  delay = 0,
  as: Tag = "h2",
  variant = "slide",
}: AnimatedTextProps) {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const words = text.split(" ");
  const v = wordVariants[variant];

  if (shouldReduce) {
    return <Tag className={cn(className)}>{text}</Tag>;
  }

  return (
    <Tag
      ref={ref}
      className={cn("overflow-hidden", className)}
      style={{ lineHeight: 1.1 }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{ verticalAlign: "bottom" }}
        >
          <motion.span
            className="inline-block"
            custom={i}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={v}
            style={{ display: "inline-block" }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// ─── Character-level animated heading ────────────────────────────────────────

interface AnimatedCharProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

export function AnimatedChar({
  text,
  className,
  delay = 0,
  as: Tag = "h1",
}: AnimatedCharProps) {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  if (shouldReduce) {
    return <Tag className={cn(className)}>{text}</Tag>;
  }

  const chars = text.split("");

  return (
    <Tag
      ref={ref}
      className={cn("overflow-hidden", className)}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{ verticalAlign: "bottom" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "115%", opacity: 0, skewY: 6 }}
            animate={
              isInView
                ? { y: 0, opacity: 1, skewY: 0 }
                : { y: "115%", opacity: 0, skewY: 6 }
            }
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 18,
              mass: 0.5,
              delay: delay + i * 0.028,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// ─── Label eyebrow with line-draw ────────────────────────────────────────────

export function AnimatedLabel({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div className="h-px w-8 bg-[#D4AF37]" />
        <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium">{text}</span>
        <div className="h-px w-8 bg-[#D4AF37]" />
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("flex items-center gap-3", className)}>
      <motion.div
        className="h-px bg-[#D4AF37]"
        initial={{ scaleX: 0, originX: 1 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: duration.medium, ease: ease.out, delay }}
        style={{ width: 32 }}
      />
      <motion.span
        className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium"
        initial={{ opacity: 0, letterSpacing: "0.6em" }}
        animate={
          isInView
            ? { opacity: 1, letterSpacing: "0.4em" }
            : { opacity: 0, letterSpacing: "0.6em" }
        }
        transition={{ duration: duration.slow, ease: ease.out, delay: delay + 0.1 }}
      >
        {text}
      </motion.span>
      <motion.div
        className="h-px bg-[#D4AF37]"
        initial={{ scaleX: 0, originX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: duration.medium, ease: ease.out, delay: delay + 0.05 }}
        style={{ width: 32 }}
      />
    </div>
  );
}
