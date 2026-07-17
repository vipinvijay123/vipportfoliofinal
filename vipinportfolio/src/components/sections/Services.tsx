import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Services"
        title="How I can help."
        description="Available for freelance and internship work across frontend development and product design."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <GlassCard className="h-full">
              <span className="font-display text-xs font-medium text-[var(--accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 font-body text-sm text-[var(--text-secondary)]">
                {s.description}
              </p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
