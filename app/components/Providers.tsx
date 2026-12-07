"use client";

import { MotionConfig } from "framer-motion";

/**
 * reducedMotion="user" makes Framer Motion honour the visitor's OS setting:
 * transform and layout animations are skipped, opacity fades still play.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
