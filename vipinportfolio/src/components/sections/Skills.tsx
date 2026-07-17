"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { skills } from "@/lib/data";
import { Code2, Palette, Terminal, Wrench, Layers } from "lucide-react";

const ICONS: Record<string, React.ElementType> = {
  Programming: Code2,
  Web: Layers,
  Tools: Wrench,
  "Core Concepts": Palette,
};

export default function Skills() {
  return (
    <section id="skills" className="section container-px mx-auto max-w-7xl">
      <SectionHeading eyebrow="Skills" title="What I work with." />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(skills).map(([category, items], i) => {
          const Icon = ICONS[category] ?? Terminal;
          return (
            <Reveal key={category} delay={i * 0.08}>
              <GlassCard className="h-full">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-2)]/20">
                  <Icon className="h-5 w-5 text-[var(--accent)]" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 px-3 py-1.5 font-body text-xs text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--accent)]/50 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
