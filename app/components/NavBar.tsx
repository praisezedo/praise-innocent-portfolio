"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { easeOut } from "../lib/motion";

const links = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "vision", label: "Vision" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Scroll-spy: highlight the chapter currently crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-canvas/75 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12"
      >
        <a
          href="#top"
          className="font-display text-2xl tracking-tight text-fg"
          onClick={() => setOpen(false)}
        >
          Praise Innocent
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative py-1 text-sm transition-colors hover:text-fg ${
                  active === id ? "text-fg" : "text-dim"
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/resume/Praise-Innocent-resume.pdf"
          download="Praise-Innocent-CV.pdf"
          className="btn hidden border border-rule text-fg hover:border-accent hover:text-accent md:inline-flex"
        >
          <Download className="h-4 w-4" aria-hidden />
          Résumé
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative h-10 w-10 md:hidden"
        >
          <motion.span
            className="absolute left-2 right-2 top-[15px] h-px bg-fg"
            animate={open ? { y: 4.5, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
          />
          <motion.span
            className="absolute left-2 right-2 top-[24px] h-px bg-fg"
            animate={open ? { y: -4.5, rotate: -45 } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
          />
        </button>
      </nav>
    </header>

    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 bg-canvas md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.ul
            className="flex h-full flex-col justify-center gap-1 px-6 pb-16"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
            }}
          >
            {links.map(({ id, label }, i) => (
              <motion.li
                key={id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
                }}
                className="border-b border-rule"
              >
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4"
                >
                  <span className="eyebrow text-accent!">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-4xl text-fg">{label}</span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
