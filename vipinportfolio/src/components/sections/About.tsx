"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { education, profile, stats } from "@/lib/data";
import { GraduationCap, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="About"
        title="A little about how I build."
        description={profile.summary}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal delay={0.05} className="lg:col-span-2">
          <GlassCard className="h-full">
            <div className="mb-6 flex items-center gap-2 text-[var(--text-secondary)]">
              <MapPin className="h-4 w-4 text-[var(--accent)]" />
              <span className="font-body text-sm">{profile.location}</span>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="font-display gradient-text text-3xl font-bold sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-1 font-body text-xs text-[var(--text-secondary)]">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="h-full">
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
              <span className="font-display text-sm font-medium text-white">Education</span>
            </div>
            {education.map((e) => (
              <div key={e.degree}>
                <p className="font-display text-lg font-medium text-white">{e.degree}</p>
                <p className="mt-1 font-body text-sm text-[var(--text-secondary)]">{e.period}</p>
                <p className="mt-1 font-body text-sm text-[var(--success)]">{e.detail}</p>
              </div>
            ))}
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
