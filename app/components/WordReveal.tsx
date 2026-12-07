"use client";

import { motion, type Variants } from "framer-motion";
import { easeOut, inViewOnce } from "../lib/motion";

type Props = {
  text: string;
  /** Words (punctuation ignored) rendered in italic accent colour. */
  emphasis?: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Seconds to wait before the first word moves. */
  delay?: number;
  /** true = play on mount (hero). false = play when scrolled into view. */
  immediate?: boolean;
};

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");

/**
 * Headline that rises word by word out of an invisible mask.
 * Each word sits in an overflow-hidden box so it looks like it is being
 * "written" onto the page rather than fading in.
 */
export default function WordReveal({
  text,
  emphasis = [],
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: Props) {
  const Tag = motion[as];
  const emph = new Set(emphasis.map(clean));
  const words = text.split(" ");

  const parent: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.055, delayChildren: delay } },
  };

  const child: Variants = {
    hidden: { y: "112%" },
    show: { y: "0%", transition: { duration: 0.9, ease: easeOut } },
  };

  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: inViewOnce };

  return (
    <Tag
      className={className}
      variants={parent}
      initial="hidden"
      {...trigger}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              variants={child}
              className={`inline-block will-change-transform ${
                emph.has(clean(word)) ? "italic text-accent" : ""
              }`}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
