import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]" />
        <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 font-body text-base text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
