"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs, ease, duration } from "@/lib/animation";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "gold" | "outline" | "ghost";
}

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  onClick,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // Outer container motion (larger range)
  const outerX = useMotionValue(0);
  const outerY = useMotionValue(0);
  const springOuterX = useSpring(outerX, springs.magnetic);
  const springOuterY = useSpring(outerY, springs.magnetic);

  // Inner text counter-motion (opposite, subtler) — creates depth parallax
  const innerX = useTransform(springOuterX, (v) => v * -0.3);
  const innerY = useTransform(springOuterY, (v) => v * -0.3);

  // Glow opacity
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!ref.current || disabled) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      outerX.set((e.clientX - cx) * strength);
      outerY.set((e.clientY - cy) * strength);
    },
    [outerX, outerY, strength, disabled]
  );

  const handleMouseLeave = useCallback(() => {
    outerX.set(0);
    outerY.set(0);
    setIsHovered(false);
  }, [outerX, outerY]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;

      // Ripple origin relative to button
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x, y }]);
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700);

      onClick?.();
    },
    [disabled, onClick]
  );

  return (
    <motion.button
      ref={ref}
      type={type}
      className={cn("relative overflow-hidden", className)}
      style={{ x: springOuterX, y: springOuterY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      disabled={disabled}
      whileTap={disabled ? {} : { scale: 0.96 }}
      transition={{ type: "spring", ...springs.crisp }}
    >
      {/* Glow bloom behind button */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(212,175,55,0.35) 0%, transparent 70%)",
          filter: "blur(12px)",
          transform: "scale(1.3)",
          zIndex: -1,
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: duration.fast, ease: ease.out }}
      />

      {/* Inner content with counter-parallax */}
      <motion.span
        className="relative z-10 flex items-center justify-center gap-[inherit] w-full h-full"
        style={{ x: innerX, y: innerY }}
      >
        {children}
      </motion.span>

      {/* Click ripples */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="absolute rounded-full bg-white/20 pointer-events-none"
          style={{ left: r.x, top: r.y, translateX: "-50%", translateY: "-50%" }}
          initial={{ width: 0, height: 0, opacity: 0.5 }}
          animate={{ width: 200, height: 200, opacity: 0 }}
          transition={{ duration: 0.65, ease: ease.out }}
        />
      ))}
    </motion.button>
  );
}
