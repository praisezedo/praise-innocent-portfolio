"use client";

import { motion } from "framer-motion";
import WordReveal from "./WordReveal";
import { easeOut, inViewOnce } from "../lib/motion";

type Props = {
  number: string;
  kicker: string;
  title: string;
  emphasis?: string[];
  className?: string;
};

/**
 * Opens every section like a chapter of a book:
 *   01 ———— Curiosity
 *   Big serif sentence.
 */
export default function ChapterHeader({
  number,
  kicker,
  title,
  emphasis,
  className = "",
}: Props) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span className="eyebrow text-accent!">{number}</span>
        <motion.span
          aria-hidden
          className="h-px w-16 origin-left bg-rule sm:w-24"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inViewOnce}
          transition={{ duration: 1, ease: easeOut }}
        />
        <span className="eyebrow">{kicker}</span>
      </div>

      <WordReveal
        text={title}
        emphasis={emphasis}
        className="display-lg mt-8 max-w-4xl"
      />
    </div>
  );
}
