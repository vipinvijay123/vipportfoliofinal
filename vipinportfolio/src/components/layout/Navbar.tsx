"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-4">
        <div
          className={`glass flex w-full items-center justify-between rounded-full px-5 py-3 transition-shadow duration-500 ${
            scrolled ? "shadow-[0_8px_40px_rgba(0,0,0,0.35)]" : ""
          }`}
        >
          <a href="#top" data-cursor="" className="font-display text-lg font-semibold tracking-tight text-white">
            VV<span className="text-[var(--accent)]">.</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-cursor=""
                className="font-body text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            data-cursor="VIEW"
            className="hidden rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-2 font-display text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.04] md:inline-block"
          >
            Let&apos;s talk
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 md:hidden"
          >
            <div className="relative h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-white transition-transform duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-4 bg-white transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-white transition-transform duration-300 ${
                  open ? "top-1/2 -rotate-45" : "top-full"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass container-px mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-3xl p-4 md:hidden"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 font-body text-sm text-[var(--text-secondary)] hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
