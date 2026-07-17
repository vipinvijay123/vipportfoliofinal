import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { education, experience } from "@/lib/data";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  return (
    <section id="resume" className="section container-px mx-auto max-w-7xl">
      <SectionHeading eyebrow="Resume" title="The short version, on paper." />

      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-1">
          <GlassCard className="flex h-full flex-col items-center justify-center text-center">
            <div className="glass flex h-16 w-16 items-center justify-center rounded-2xl">
              <FileText className="h-7 w-7 text-[var(--accent)]" />
            </div>
            <p className="mt-5 font-display text-lg font-semibold text-white">
              Vipin Vijay — Resume
            </p>
            <p className="mt-1 font-body text-sm text-[var(--text-secondary)]">PDF · Updated 2026</p>
            <a
              href="/resume.pdf"
              download
              data-cursor="VIEW"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-6 py-3 font-display text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.04]"
            >
              <Download className="h-4 w-4" /> Download PDF
            </a>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-2">
          <GlassCard className="h-full">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
              Education
            </h3>
            {education.map((e) => (
              <div key={e.degree} className="mt-3 border-b border-white/5 pb-5">
                <p className="font-display text-base font-medium text-white">{e.degree}</p>
                <p className="mt-1 font-body text-sm text-[var(--text-secondary)]">
                  {e.period} · {e.detail}
                </p>
              </div>
            ))}

            <h3 className="mt-6 font-display text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
              Experience
            </h3>
            <div className="mt-3 space-y-4">
              {experience.map((e) => (
                <div key={e.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-base font-medium text-white">{e.role}</p>
                    <span className="font-body text-xs text-[var(--text-secondary)]">{e.period}</span>
                  </div>
                  <p className="font-body text-sm text-[var(--text-secondary)]">{e.org}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
