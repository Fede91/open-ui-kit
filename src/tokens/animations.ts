/** Animation tokens for OPEN/ design system */

/** CSS transition durations */
export const durations = {
  fast: "200ms",
  normal: "300ms",
  slow: "700ms",
} as const;

/** CSS easing functions */
export const easings = {
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
} as const;

/** Framer Motion variants */
export const motionVariants = {
  /** Fade in from below — used for sections */
  fadeInUp: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" },
  },

  /** Simple fade in — used for hero */
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1 },
  },

  /** Scale in — used for modals */
  scaleIn: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },

  /** Slide up — used for banners */
  slideUp: {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 100, opacity: 0 },
  },

  /** Accordion expand */
  expand: {
    initial: { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: { height: 0, opacity: 0 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
} as const;
