import type { Transition, Variants } from "framer-motion";

/** One easing curve used everywhere so the whole site moves with one voice. */
export const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

export const stagger = (gap = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
});

/** Trigger once, slightly before the element is fully in view. */
export const inViewOnce = { once: true, margin: "0px 0px -12% 0px" } as const;

export const springSoft: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 0.8,
};
