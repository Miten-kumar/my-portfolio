import type { Variants } from "framer-motion";

// Shared motion language. Every value here traces back to the Motion-Driven
// style spec in design-system/miten-patel-portfolio/MASTER.md: 150-400ms,
// GPU-only properties (opacity/transform), purposeful not decorative.

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export const staggerChildren = (stagger = 0.08): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  },
});

export const hoverLift = {
  rest: { y: 0 },
  hover: { y: -4, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } },
};
