"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import PraisePhoto from "@/public/images/Praise-Photo.jpeg";
import ChapterHeader from "../components/ChapterHeader";
import Reveal from "../components/Reveal";
import ScrollWords from "../components/ScrollWords";
import { easeOut, inViewOnce } from "../lib/motion";

const facts = [
  { label: "Studying", value: "B.Eng. Software Engineering, FUTO" },
  { label: "Focus", value: "Frontend engineering and AI-enabled software" },
  { label: "Open to", value: "Internships, freelance work and collaborations" },
];

export default function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="about"
      className="relative px-6 py-28 md:px-12 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <ChapterHeader
          number="01"
          kicker="Curiosity"
          title="It started with wanting to see how things actually work."
          emphasis={["actually"]}
        />

        <ScrollWords
          className="display-md mt-16 max-w-4xl text-fg md:mt-24"
          text="My journey into technology started from curiosity: wanting to understand how websites, applications and digital systems work behind the scenes. Over time, that curiosity became a strong passion for software engineering, frontend development and artificial intelligence."
        />

        <div className="mt-20 grid items-start gap-14 md:mt-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <motion.div
            ref={photoRef}
            className="relative mx-auto w-full max-w-sm overflow-hidden border border-rule bg-raise lg:mx-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewOnce}
            transition={{ duration: 1, ease: easeOut }}
          >
            <div className="relative aspect-4/5 w-full overflow-hidden">
              <motion.div
                className="absolute inset-0 -top-[8%] -bottom-[8%]"
                style={{ y: photoY }}
              >
                <Image
                  src={PraisePhoto}
                  alt="Praise Innocent standing outdoors on the FUTO campus"
                  fill
                  sizes="(max-width: 1023px) 384px, 40vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          <div className="max-w-2xl">
            <Reveal>
              <p className="leading-8 text-dim md:text-lg md:leading-9">
                I enjoy building modern, interactive web experiences. I started
                with the foundations (HTML, CSS, JavaScript and TypeScript) and
                now bring them to life with React, Next.js, Tailwind CSS and
                Framer Motion.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 leading-8 text-dim md:text-lg md:leading-9">
                Right now I&apos;m focused on growing as an engineer: learning
                deeply, and building projects that combine creativity, software
                and innovation.
              </p>
            </Reveal>

            <dl className="mt-12 border-t border-rule">
              {facts.map((fact, i) => (
                <Reveal
                  key={fact.label}
                  delay={0.1 + i * 0.07}
                  className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
                >
                  <dt className="eyebrow pt-1">{fact.label}</dt>
                  <dd className="text-fg">{fact.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
