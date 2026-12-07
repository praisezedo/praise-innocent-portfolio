"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ChapterHeader from "../components/ChapterHeader";
import Reveal from "../components/Reveal";
import { skills, tierOf, type Tier } from "../constants/skills";
import { easeOut } from "../lib/motion";

const filters: ("All" | Tier)[] = ["All", "Fluent", "Working", "Exploring"];

const blurb: Record<"All" | Tier, string> = {
  All: "Everything I currently use and study.",
  Fluent: "What I reach for without thinking.",
  Working: "Tools I build real projects with.",
  Exploring: "Where I'm deliberately stretching.",
};

export default function Skills() {
  const [filter, setFilter] = useState<"All" | Tier>("All");

  const visible = skills.filter(
    (s) => filter === "All" || tierOf(s.level) === filter
  );

  return (
    <section
      id="skills"
      className="relative border-t border-rule px-6 py-28 md:px-12 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <ChapterHeader
          number="03"
          kicker="Craft"
          title="The tools I use to turn ideas into interfaces."
          emphasis={["interfaces."]}
        />

        <Reveal className="mt-14 flex flex-col gap-6 md:mt-20 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-dim">{blurb[filter]}</p>

          <div
            role="tablist"
            aria-label="Filter by proficiency"
            className="flex flex-wrap gap-1 rounded-full border border-rule p-1"
          >
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                type="button"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  filter === f ? "text-on-accent" : "text-dim hover:text-fg"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="skill-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="relative mt-8 border-t border-rule">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((skill) => {
              const Icon = skill.icon;
              const tier = tierOf(skill.level);

              return (
                <motion.li
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: easeOut }}
                  className="group border-b border-rule"
                >
                  <a
                    href={skill.docs}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${skill.name} documentation`}
                    className="grid items-center gap-x-8 gap-y-3 px-1 py-6 transition-colors md:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_9rem] md:py-7 md:hover:bg-fg/3"
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        className="shrink-0 text-2xl text-dim transition-colors group-hover:text-accent"
                        aria-hidden
                      />
                      <div>
                        <h3 className="display-md text-[clamp(1.4rem,2.2vw,1.9rem)]!">
                          {skill.name}
                        </h3>
                        <p className="eyebrow mt-1">{skill.group}</p>
                      </div>
                    </div>

                    <p className="text-sm leading-7 text-dim md:text-base">
                      {skill.description}
                    </p>

                    <div className="flex items-center gap-4 md:justify-end">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs ${
                          tier === "Fluent"
                            ? "border-accent/60 text-accent"
                            : "border-rule text-dim"
                        }`}
                      >
                        {tier}
                      </span>
                      <span
                        aria-hidden
                        className="text-dim transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </div>
                  </a>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
