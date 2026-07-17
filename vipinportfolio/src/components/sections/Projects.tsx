"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { projects, type Project } from "@/lib/data";
import { ArrowUpRight, X } from "lucide-react";
import { GithubLogo } from "@phosphor-icons/react/dist/csr/GithubLogo";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work."
        description="Real projects with real constraints — hackathon builds, leadership work, and this site itself. In-progress items are labeled honestly rather than dressed up."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <button
              onClick={() => setSelected(p)}
              data-cursor="OPEN"
              className="group block w-full text-left"
            >
              <GlassCard className="flex h-full flex-col">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-body text-[10px] font-medium uppercase tracking-wide ${
                      p.status === "Complete"
                        ? "bg-[var(--success)]/10 text-[var(--success)]"
                        : "bg-white/10 text-[var(--text-secondary)]"
                    }`}
                  >
                    {p.status}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 font-body text-sm text-[var(--text-secondary)]">
                  {p.tagline}
                </p>
                {p.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/10 px-2.5 py-1 font-body text-[11px] text-[var(--text-secondary)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-8"
            >
              <button
                onClick={() => setSelected(null)}
                data-cursor=""
                className="glass absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full"
                aria-label="Close"
              >
                <X className="h-4 w-4 text-white" />
              </button>

              <span
                className={`rounded-full px-3 py-1 font-body text-[10px] font-medium uppercase tracking-wide ${
                  selected.status === "Complete"
                    ? "bg-[var(--success)]/10 text-[var(--success)]"
                    : "bg-white/10 text-[var(--text-secondary)]"
                }`}
              >
                {selected.status}
              </span>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                {selected.title}
              </h3>
              {selected.context && (
                <p className="mt-1 font-body text-sm text-[var(--accent)]">
                  {selected.context} {selected.period && `· ${selected.period}`}
                </p>
              )}

              <p className="mt-5 font-body text-sm leading-relaxed text-[var(--text-secondary)]">
                {selected.overview}
              </p>

              {selected.problem && (
                <DetailBlock title="Problem Statement" text={selected.problem} />
              )}
              {selected.goal && <DetailBlock title="My Goal" text={selected.goal} />}
              {selected.features && selected.features.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-display text-sm font-semibold text-white">Features</h4>
                  <ul className="mt-2 space-y-2">
                    {selected.features.map((f) => (
                      <li key={f} className="flex gap-2 font-body text-sm text-[var(--text-secondary)]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {selected.architecture && (
                <DetailBlock title="Architecture" text={selected.architecture} />
              )}
              {selected.challenges && (
                <DetailBlock title="Challenges" text={selected.challenges} />
              )}
              {selected.learned && (
                <DetailBlock title="What I Learned" text={selected.learned} />
              )}
              {selected.future && (
                <DetailBlock title="Future Improvements" text={selected.future} />
              )}

              {selected.stack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 px-3 py-1 font-body text-xs text-[var(--text-secondary)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              {(selected.github || selected.demo) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {selected.github && (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="VISIT"
                      className="glass gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-sm font-medium text-white"
                    >
                      <GithubLogo className="h-4 w-4" weight="fill" /> Code
                    </a>
                  )}
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="VISIT"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-2.5 font-display text-sm font-medium text-white"
                    >
                      Live Demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DetailBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-6">
      <h4 className="font-display text-sm font-semibold text-white">{title}</h4>
      <p className="mt-2 font-body text-sm leading-relaxed text-[var(--text-secondary)]">{text}</p>
    </div>
  );
}
