"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've put this into practice."
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent)] via-white/10 to-transparent sm:left-[19px]" />

        <div className="space-y-8">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.1}>
              <div className="relative pl-10 sm:pl-14">
                <div className="glass absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full sm:h-10 sm:w-10">
                  <Briefcase className="h-4 w-4 text-[var(--accent)]" />
                </div>
                <div className="glass gradient-border rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(138,99,248,0.15)]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.role}
                    </h3>
                    <span className="font-body text-xs text-[var(--accent)]">{item.period}</span>
                  </div>
                  <p className="mt-1 font-body text-sm text-[var(--text-secondary)]">{item.org}</p>
                  <ul className="mt-4 space-y-2">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-2 font-body text-sm text-[var(--text-secondary)]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
