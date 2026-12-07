"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import ChapterHeader from "../components/ChapterHeader";
import Reveal from "../components/Reveal";
import { projects } from "../constants/projects";
import { easeOut, inViewOnce } from "../lib/motion";

type Project = (typeof projects)[number];

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const flip = index % 2 === 1;

  // The screenshot settles from slightly zoomed-in as the row crosses the screen.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <article
      ref={ref}
      className="grid items-center gap-10 border-t border-rule py-14 md:py-20 lg:grid-cols-12 lg:gap-16"
    >
      {/* Browser-style frame */}
      <motion.a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title} live demo`}
        className={`group block overflow-hidden rounded-md border border-rule bg-raise lg:col-span-7 ${
          flip ? "lg:order-2" : ""
        }`}
        initial={{ opacity: 0, clipPath: "inset(12% 0 0 0)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        viewport={inViewOnce}
        transition={{ duration: 1, ease: easeOut }}
      >
        <div className="flex h-9 items-center gap-2 border-b border-rule px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="ml-3 truncate font-mono text-[0.7rem] text-dim">
            {project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        </div>

        <div className="relative aspect-[9/4] overflow-hidden">
          <motion.div className="absolute inset-0" style={{ scale }}>
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>
      </motion.a>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <Reveal>
          <p className="eyebrow">
            <span className="text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            {"  /  "}
            {project.tech.slice(0, 3).join(" · ")}
          </p>

          <h3 className="display-lg mt-5">{project.title}</h3>

          <p className="mt-6 leading-8 text-dim">{project.description}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-rule px-3 py-1 font-mono text-xs text-dim"
              >
                {t}
              </li>
            ))}
          </ul>

          <ul className="mt-8 space-y-2 text-sm text-dim">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.14} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} live demo`}
            className="btn bg-fg text-canvas hover:bg-accent hover:text-on-accent"
          >
            Live demo <span aria-hidden>↗</span>
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} GitHub repository`}
            className="btn border border-rule text-fg hover:border-accent hover:text-accent"
          >
            Source code
          </a>
        </Reveal>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative px-6 py-28 md:px-12 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <ChapterHeader
          number="04"
          kicker="Proof"
          title="Things I've built to learn how products really work."
          emphasis={["built"]}
        />

        <Reveal>
          <p className="mt-8 max-w-xl leading-8 text-dim">
            Each project taught me something different about frontend
            engineering, UI systems, animation and problem-solving in real
            applications.
          </p>
        </Reveal>

        <div className="mt-16 md:mt-24">
          {projects.map((project, i) => (
            <ProjectRow key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
