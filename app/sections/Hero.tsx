"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import PraiseAvatar from "@/public/images/Praise - avatar.jpeg";
import WordReveal from "../components/WordReveal";
import { easeOut } from "../lib/motion";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  // As the hero scrolls away, the portrait drifts slower than the text.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: easeOut, delay },
  });

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden px-6 pt-28 md:px-12 lg:px-24"
    >
      {/* A single warm light source; deliberately quiet. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-136 w-136 rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 pb-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p {...rise(0.1)} className="eyebrow">
            Frontend developer · Software engineering student
          </motion.p>

          <WordReveal
            as="h1"
            immediate
            delay={0.25}
            text="Praise Innocent builds software that makes people's lives easier."
            emphasis={["easier."]}
            className="display-xl mt-8"
          />

          <motion.p
            {...rise(0.95)}
            className="mt-8 max-w-xl text-base leading-8 text-dim md:text-lg"
          >
            I study software engineering at FUTO and build thoughtful web
            interfaces, with a long-term focus on AI-enabled software that
            feels natural to use.
          </motion.p>

          <motion.div
            {...rise(1.1)}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="btn bg-fg text-canvas hover:bg-accent hover:text-on-accent"
            >
              View selected work
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>

            <a
              href="/resume/Praise-Innocent-resume.pdf"
              download="Praise-Innocent-CV.pdf"
              className="btn border border-rule text-fg hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download CV
            </a>

            <a
              href="#contact"
              className="px-3 py-3 text-sm text-dim underline-offset-4 transition-colors hover:text-fg hover:underline"
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        {/* Arched portrait: image drifts inside a fixed frame. */}
        <motion.div
          className="relative mx-auto w-full max-w-xs lg:mr-0 lg:max-w-sm"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.35 }}
        >
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-accent/40"
          />
          <div className="relative aspect-4/5 overflow-hidden rounded-t-full bg-raise">
            <motion.div
              className="absolute inset-0 top-[-7%] bottom-[-7%]"
              style={{ y: portraitY }}
            >
              <Image
                src={PraiseAvatar}
                alt="Illustrated portrait of Praise Innocent"
                fill
                priority
                sizes="(max-width: 1023px) 320px, 384px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        {...rise(1.4)}
        className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-6 border-t border-rule py-5"
      >
        <p className="eyebrow">B.Eng. Software Engineering · FUTO · 400 Level</p>
        <p className="eyebrow hidden sm:block">
          Open to internships, freelance and frontend roles
        </p>
      </motion.div>
    </section>
  );
}
