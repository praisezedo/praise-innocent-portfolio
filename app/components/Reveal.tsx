"use client";

import { motion } from "framer-motion";
import { fadeUp, inViewOnce } from "../lib/motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "li" | "article";
};

/** Fade-and-rise when scrolled into view. Plays once. */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: Props) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}
