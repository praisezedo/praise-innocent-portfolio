"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import ChapterHeader from "../components/ChapterHeader";
import Reveal from "../components/Reveal";

const socials = [
  { label: "GitHub", href: "https://github.com/praisezedo", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/praise-innocent-bb3949353/",
    icon: FaLinkedin,
  },
  { label: "X", href: "https://x.com/UObinna66464", icon: FaXTwitter },
  { label: "WhatsApp", href: "https://wa.me/2347050243807", icon: FaWhatsapp },
];

const fieldClass =
  "w-full border-0 border-b border-rule bg-transparent px-0 py-3 text-fg outline-none transition-colors placeholder:text-dim/60 focus:border-accent";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setStatus(null);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStatus({ ok: true, text: "Message sent. I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({
        ok: false,
        text: "Something went wrong. Please try again, or reach me on LinkedIn or WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-rule px-6 py-28 md:px-12 md:py-36 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <ChapterHeader
          number="06"
          kicker="Conversation"
          title="Let's build something meaningful together."
          emphasis={["meaningful"]}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="max-w-md leading-8 text-dim md:text-lg md:leading-9">
                I&apos;m open to collaborations, freelance opportunities,
                internships and frontend engineering roles. I also enjoy
                conversations about software engineering, AI and modern web
                experiences.
              </p>
            </Reveal>

            <ul className="mt-12 border-t border-rule">
              {socials.map(({ label, href, icon: Icon }, i) => (
                <Reveal as="li" key={label} delay={i * 0.06}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-rule py-5 transition-colors hover:text-accent"
                  >
                    <span className="flex items-center gap-4">
                      <Icon className="text-xl text-dim transition-colors group-hover:text-accent" aria-hidden />
                      <span className="display-md text-[clamp(1.25rem,2vw,1.6rem)]!">
                        {label}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="text-dim transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="eyebrow">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="eyebrow">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="eyebrow">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="What would you like to build or discuss?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn bg-fg text-canvas hover:bg-accent hover:text-on-accent disabled:opacity-50"
                >
                  {loading ? "Sending…" : "Send message"}
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status?.ok ? "text-accent" : "text-red-400"
                  }`}
                >
                  {status?.text}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
