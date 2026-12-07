"use client";

import { motion } from "framer-motion";
import ChapterHeader from "../components/ChapterHeader";
import Reveal from "../components/Reveal";
import { easeOut, inViewOnce } from "../lib/motion";

const principles = [
  {
    title: "Human-centered software",
    body: "Future software should feel intuitive and natural, helping people interact with technology more seamlessly.",
  },
  {
    title: "Intelligent interfaces",
    body: "AI will increasingly become part of user experiences, helping systems become more adaptive, personalized and responsive.",
  },
  {
    title: "Immersive web experiences",
    body: "Modern web experiences will keep evolving through animation, motion systems, 3D interaction and real-time visuals.",
  },
];

export default function Vision() {
  return (
    // The one light chapter: a change of pace before the final stretch.
    <section
      id="vision"
      className="theme-paper relative bg-canvas px-6 py-28 text-fg md:px-12 md:py-40 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <ChapterHeader
          number="05"
          kicker="Direction"
          title="Software will feel more intelligent, immersive and human."
          emphasis={["human."]}
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="leading-8 text-dim md:text-lg md:leading-9">
              I see modern software evolving beyond static interfaces into
              systems that are more interactive, adaptive and deeply
              integrated into everyday life. The future of technology
              isn&apos;t just about writing code. It&apos;s about creating
              digital experiences that feel natural, responsive and meaningful
              to people.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="leading-8 text-dim md:text-lg md:leading-9">
              I&apos;m especially interested in the intersection of frontend
              engineering, artificial intelligence, animation and immersive web
              experiences, and in products that combine intelligent systems
              with beautiful interfaces to be both functional and emotionally
              engaging.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-14 md:mt-28 md:grid-cols-3">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: 0.8, ease: easeOut, delay: i * 0.1 }}
            >
              {/* rule draws left to right */}
              <motion.span
                aria-hidden
                className="block h-px origin-left bg-fg"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={inViewOnce}
                transition={{ duration: 1.1, ease: easeOut, delay: i * 0.1 }}
              />
              <p className="eyebrow mt-5 text-accent!">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display-md mt-3">{p.title}</h3>
              <p className="mt-4 leading-7 text-dim">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
