"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { certifications } from "@/lib/data";
import { Award, X } from "lucide-react";

export default function Certifications() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="certifications" className="section container-px mx-auto max-w-7xl">
      <SectionHeading eyebrow="Certifications" title="Continuous learning." />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.05}>
            <button
              onClick={() => setActive(i)}
              data-cursor="VIEW"
              className="block w-full text-left"
            >
              <GlassCard className="flex h-full items-start gap-4">
                <div className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Award className="h-5 w-5 text-[var(--accent)]" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-body text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                </div>
              </GlassCard>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-md rounded-3xl p-8 text-center"
            >
              <button
                onClick={() => setActive(null)}
                className="glass absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full"
                aria-label="Close"
              >
                <X className="h-4 w-4 text-white" />
              </button>
              <div className="glass mx-auto flex h-16 w-16 items-center justify-center rounded-2xl">
                <Award className="h-7 w-7 text-[var(--accent)]" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                {certifications[active].title}
              </h3>
              <p className="mt-2 font-body text-sm text-[var(--text-secondary)]">
                {certifications[active].issuer}
              </p>
              {certifications[active].period && (
                <p className="mt-1 font-body text-xs text-[var(--accent)]">
                  {certifications[active].period}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
