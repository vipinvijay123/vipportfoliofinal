import { skills } from "@/lib/data";

const ALL = Object.values(skills).flat();
const ROW = [...ALL, ...ALL];

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative overflow-hidden py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent" />
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
        {ROW.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-display whitespace-nowrap text-2xl font-medium text-white/20 transition-colors sm:text-3xl"
          >
            {tech}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
