"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { springs, ease, duration } from "@/lib/animation";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

/**
 * Premium card with:
 * - Spring-based 3D tilt that follows the cursor
 * - Mouse-tracked spotlight gradient
 * - Hover border glow
 * - Smooth spring return on leave
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(212,175,55,0.08)",
  maxTilt = 8,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springRotX = useSpring(rotateX, { stiffness: 180, damping: 28, mass: 0.5 });
  const springRotY = useSpring(rotateY, { stiffness: 180, damping: 28, mass: 0.5 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rotateY.set((px - 0.5) * maxTilt * 2);
      rotateX.set((0.5 - py) * maxTilt * 2);
      glowX.set(px * 100);
      glowY.set(py * 100);
    },
    [rotateX, rotateY, glowX, glowY, maxTilt]
  );

  const handleEnter = useCallback(() => setIsHovered(true), []);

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
      className={cn("relative overflow-hidden", className)}
      style={{
        rotateX: springRotX,
        rotateY: springRotY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", ...springs.snappy }}
    >
      {/* Animated spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-[inherit] z-10"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, ${spotlightColor} 0%, transparent 55%)`
            : "none",
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: duration.fast }}
      />

      {/* Border glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10"
        style={{ border: "1px solid rgba(212,175,55,0)" }}
        animate={{
          borderColor: isHovered
            ? "rgba(212,175,55,0.25)"
            : "rgba(212,175,55,0)",
        }}
        transition={{ duration: duration.normal, ease: ease.out }}
      />

      {/* Content */}
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
}

/**
 * Live spotlight gradient — updates via JS for smooth tracking.
 * Used inside SpotlightCard for real-time gradient updates.
 */
export function LiveSpotlight({
  x,
  y,
  color = "rgba(212,175,55,0.08)",
  visible,
}: {
  x: number;
  y: number;
  color?: string;
  visible: boolean;
}) {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none rounded-[inherit]"
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, ${color} 0%, transparent 55%)`,
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    />
  );
}
