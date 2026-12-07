"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import ChapterHeader from "../components/ChapterHeader";
import Reveal from "../components/Reveal";
import { easeOut, inViewOnce } from "../lib/motion";

const focusAreas = [
  "Software engineering fundamentals",
  "Data structures and algorithms",
  "Web development and frontend engineering",
  "Problem solving and system design",
  "Building practical projects",
  "AI-enabled software",
];

export default function Education() {
  const listRef = useRef<HTMLOListElement>(null);

  // The vertical rule beside the list draws itself as you read down it.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section
      id="education"
      className="relative border-t border-rule px-6 py-28 md:px-12 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <ChapterHeader
          number="02"
          kicker="Foundation"
          title="Learning the fundamentals properly, before the tools."
          emphasis={["fundamentals"]}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Institution</p>
              <h3 className="display-md mt-4">
                Federal University of Technology, Owerri
              </h3>
              <p className="mt-2 text-dim">FUTO</p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10 flex flex-wrap gap-3">
              <span className="rounded-full border border-accent/50 px-4 py-1.5 text-sm text-accent">
                B.Eng. Software Engineering
              </span>
              <span className="rounded-full border border-rule px-4 py-1.5 text-sm text-dim">
                300 Level
              </span>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-10 max-w-md leading-8 text-dim">
                I&apos;m building a solid foundation in software engineering,
                problem-solving, system design and programming, with a focus on
                how software is designed, built and improved to solve
                meaningful problems.
              </p>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7 lg:pl-10">
            <p className="eyebrow mb-6">Focus areas</p>

            <div className="relative">
              {/* track + animated fill */}
              <span
                aria-hidden
                className="absolute bottom-0 left-0 top-0 w-px bg-rule"
              />
              <motion.span
                aria-hidden
                style={{ scaleY: draw }}
                className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent"
              />

              <ol ref={listRef} className="pl-8">
                {focusAreas.map((area, i) => (
                  <motion.li
                    key={area}
                    className="relative flex items-baseline gap-6 border-b border-rule py-6"
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={inViewOnce}
                    transition={{ duration: 0.8, ease: easeOut, delay: i * 0.04 }}
                  >
                    <span
                      aria-hidden
                      className="absolute -left-[2.2rem] top-[2.1rem] h-2 w-2 rounded-full bg-accent"
                    />
                    <span className="eyebrow w-8 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display-md text-[clamp(1.25rem,2vw,1.75rem)]!">
                      {area}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
