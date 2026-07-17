import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(138,99,248,0.15),transparent_60%)]" />
      <span className="font-display gradient-text text-8xl font-bold sm:text-9xl">404</span>
      <h1 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
        This page wandered off.
      </h1>
      <p className="mt-3 max-w-md font-body text-sm text-[var(--text-secondary)]">
        The page you&apos;re looking for doesn&apos;t exist, or has moved somewhere else.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-6 py-3 font-display text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.04]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
    </main>
  );
}
