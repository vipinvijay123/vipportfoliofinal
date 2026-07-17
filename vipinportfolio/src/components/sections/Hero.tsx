"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { profile, stats } from "@/lib/data";

const HERO_VIDEO =
  "https://res.cloudinary.com/dprydfxok/video/upload/v1782586973/portfolio_hero_bg_zuhahj.webm";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 * i },
  }),
};

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hasStarted = false;

    // Start playback from the very first frame only once metadata (and
    // therefore an accurate duration/seek position) is actually available —
    // calling play() before that can cause some browsers to begin from an
    // unexpected offset.
    const startFromBeginning = () => {
      if (hasStarted) return;
      hasStarted = true;
      video.currentTime = 0;
      video.play().catch(() => {});
    };

    // Freeze on the final frame once the video finishes — never loop,
    // never reset to black or frame 0.
    const holdLastFrame = () => {
      video.pause();
      if (Number.isFinite(video.duration)) {
        video.currentTime = video.duration;
      }
    };

    if (video.readyState >= 1) {
      // Metadata already loaded (e.g. from cache) — safe to start now.
      startFromBeginning();
    } else {
      video.addEventListener("loadedmetadata", startFromBeginning, { once: true });
    }
    video.addEventListener("ended", holdLastFrame);

    return () => {
      video.removeEventListener("loadedmetadata", startFromBeginning);
      video.removeEventListener("ended", holdLastFrame);
    };
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[var(--bg)]">
      {/* Background video — DO NOT REPLACE. Autoplay, muted, playsinline, no loop, cover. */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        loop={false}
        preload="auto"
      >
        <source src={HERO_VIDEO} type="video/webm" />
      </video>

      {/* Locked overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030305]/70 via-[#030305]/60 to-[#030305] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(138,99,248,0.18),transparent_60%)] pointer-events-none" />

      <Navbar />

      <div className="container-px relative z-10 mx-auto flex w-full max-w-7xl flex-col pt-32 pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
          className="glass mb-8 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--success)]" />
          <span className="font-body text-xs tracking-wide text-[var(--text-secondary)]">
            Open to Software Engineering Internships
          </span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={1}
          variants={fadeUp}
          className="font-display max-w-4xl text-[13vw] font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={2}
          variants={fadeUp}
          className="mt-6 max-w-xl font-display text-xl text-[var(--text-secondary)] sm:text-2xl"
        >
          <span className="gradient-text">{profile.role}</span> — building
          clean, end-to-end software from hackathons to production.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={3}
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            data-cursor="VIEW"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-7 py-3.5 font-display text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.04]"
          >
            View Work
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            data-cursor=""
            className="glass gradient-border inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.04]"
          >
            Get in Touch
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={4}
          variants={fadeUp}
          className="mt-20 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="border-l border-white/10 pl-4">
              <div className="font-display text-2xl font-semibold text-white">{s.value}</div>
              <div className="mt-1 font-body text-xs text-[var(--text-secondary)]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        data-cursor="SCROLL"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/50"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
