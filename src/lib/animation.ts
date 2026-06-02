/**
 * Premium animation system — Apple-grade motion primitives.
 * Every curve, spring, and duration is hand-tuned for 60fps luxury feel.
 */

// ─── Spring presets ───────────────────────────────────────────────────────────

export const springs = {
  /** Ultra-gentle, used for parallax and ambient float */
  ambient: { stiffness: 40, damping: 20, mass: 1.2 },
  /** Smooth, used for most scroll reveals */
  gentle: { stiffness: 80, damping: 25, mass: 0.8 },
  /** Default interactive spring */
  default: { stiffness: 120, damping: 22, mass: 0.6 },
  /** Snappy, used for hover states and button feedback */
  snappy: { stiffness: 200, damping: 24, mass: 0.4 },
  /** Crisp, used for micro-interactions */
  crisp: { stiffness: 350, damping: 28, mass: 0.3 },
  /** Magnetic button follow */
  magnetic: { stiffness: 150, damping: 18, mass: 0.1 },
  /** Modal / overlay entrance */
  modal: { stiffness: 100, damping: 20, mass: 0.7 },
} as const;

// ─── Easing curves ────────────────────────────────────────────────────────────

export const ease = {
  /** Apple's signature easing — the "out expo" feel */
  out: [0.16, 1, 0.3, 1] as const,
  /** Smooth acceleration then ease out */
  inOut: [0.45, 0, 0.15, 1] as const,
  /** Sharp entrance, drift out */
  sharp: [0.77, 0, 0.175, 1] as const,
  /** Cinematic — slow start, fast middle, slow end */
  cinematic: [0.25, 0.1, 0.25, 1] as const,
  /** Overshoot slightly — energetic */
  bounce: [0.34, 1.56, 0.64, 1] as const,
  /** Ultra-smooth, long tail */
  silk: [0.04, 0.62, 0.23, 0.98] as const,
} as const;

// ─── Duration scales ─────────────────────────────────────────────────────────

export const duration = {
  instant: 0.12,
  fast: 0.2,
  normal: 0.4,
  medium: 0.6,
  slow: 0.8,
  cinematic: 1.1,
  epic: 1.6,
} as const;

// ─── Stagger helpers ─────────────────────────────────────────────────────────

export const stagger = {
  tight: 0.04,
  default: 0.07,
  loose: 0.12,
  cinematic: 0.18,
} as const;

// ─── Shared variant factories ─────────────────────────────────────────────────

/** Clip-path reveal from bottom — premium text entrance */
export const clipReveal = {
  hidden: {
    clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
    opacity: 0,
  },
  visible: {
    clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
    opacity: 1,
  },
};

/** Slide-up with blur — signature Apple reveal */
export const blurSlide = (y = 40, blur = 8) => ({
  hidden: {
    opacity: 0,
    y,
    filter: `blur(${blur}px)`,
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  },
});

/** 3D tilt entrance — depth reveal */
export const depthReveal = (rotateX = 15, y = 60) => ({
  hidden: {
    opacity: 0,
    y,
    rotateX,
    transformPerspective: 1000,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transformPerspective: 1000,
  },
});

/** Scale + blur — UI element pop */
export const scalePop = {
  hidden: { opacity: 0, scale: 0.88, filter: "blur(6px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
};

/** Container stagger — children animate sequentially */
export const containerStagger = (delay = 0, childDelay = stagger.default) => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren: delay,
      staggerChildren: childDelay,
    },
  },
});

/** Line draw — horizontal metallic line reveal */
export const lineDraw = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, originX: 0 },
};
