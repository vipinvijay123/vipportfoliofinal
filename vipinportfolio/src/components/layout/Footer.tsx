"use client";

import { profile } from "@/lib/data";
import { Mail, ArrowUp } from "lucide-react";
import { GithubLogo } from "@phosphor-icons/react/dist/csr/GithubLogo";
import { LinkedinLogo } from "@phosphor-icons/react/dist/csr/LinkedinLogo";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="noise relative border-t border-white/5 bg-[var(--bg)]">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#top" className="font-display text-2xl font-semibold text-white">
              VV<span className="text-[var(--accent)]">.</span>
            </a>
            <p className="mt-3 max-w-xs font-body text-sm text-[var(--text-secondary)]">
              {profile.role} based in {profile.location}.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
              >
                <GithubLogo className="h-4 w-4" weight="fill" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
              >
                <LinkedinLogo className="h-4 w-4" weight="fill" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 sm:flex sm:flex-col">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-body text-sm text-[var(--text-secondary)] transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass gradient-border flex h-11 w-11 items-center justify-center self-start rounded-full text-white transition-transform duration-300 hover:scale-110 sm:self-auto"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div className="glass mt-12 h-px w-full" />

        <p className="mt-6 font-body text-xs text-white/30">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, GSAP & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
