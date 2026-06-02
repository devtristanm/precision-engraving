"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { springs } from "@/lib/animation";

/**
 * Returns spring-smoothed mouse position values relative to an element.
 * Normalised to [-1, 1] from center of the element.
 */
export function useMouseParallax(strength = 0.15) {
  const ref = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, springs.ambient);
  const y = useSpring(rawY, springs.ambient);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      rawX.set((e.clientX - cx) * strength);
      rawY.set((e.clientY - cy) * strength);
    },
    [rawX, rawY, strength]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove as EventListener);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove as EventListener);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return { ref, x, y };
}

/**
 * Returns spring-smoothed global mouse position.
 * Useful for ambient light / cursor glow effects.
 */
export function useGlobalMouse() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 30, damping: 20, mass: 1.5 });
  const y = useSpring(rawY, { stiffness: 30, damping: 20, mass: 1.5 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [rawX, rawY]);

  return { x, y };
}

/**
 * Returns a 3D tilt effect for card elements.
 * Normalised rotateX/rotateY in degrees.
 */
export function useCardTilt(maxTilt = 12) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springRotX = useSpring(rotateX, { stiffness: 200, damping: 30, mass: 0.5 });
  const springRotY = useSpring(rotateY, { stiffness: 200, damping: 30, mass: 0.5 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;  // 0→1
      const py = (e.clientY - rect.top) / rect.height;  // 0→1
      rotateY.set((px - 0.5) * maxTilt * 2);
      rotateX.set((0.5 - py) * maxTilt * 2);
      glowX.set(px * 100);
      glowY.set(py * 100);
    },
    [rotateX, rotateY, glowX, glowY, maxTilt]
  );

  const handleLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
  }, [rotateX, rotateY, glowX, glowY]);

  return { ref, springRotX, springRotY, glowX, glowY, handleMove, handleLeave };
}
