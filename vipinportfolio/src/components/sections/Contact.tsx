"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { profile } from "@/lib/data";
import { Loader2, Mail, Send, CheckCircle2, XCircle } from "lucide-react";
import { GithubLogo } from "@phosphor-icons/react/dist/csr/GithubLogo";
import { LinkedinLogo } from "@phosphor-icons/react/dist/csr/LinkedinLogo";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(3, "Give it a short subject"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    if (status === "loading") return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="contact" className="section container-px mx-auto max-w-7xl">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something."
        description="Open to internships, freelance work, and collaborations. Reach out and I'll get back to you soon."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <GlassCard className="flex h-full flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">Direct contact</h3>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="mt-4 flex items-center gap-3 font-body text-sm text-[var(--text-secondary)] transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" />
                {profile.email}
              </a>
            </div>

            <div className="mt-8 flex gap-3">
              <SocialIcon href={profile.github} label="GitHub">
                <GithubLogo className="h-4 w-4" weight="fill" />
              </SocialIcon>
              <SocialIcon href={profile.linkedin} label="LinkedIn">
                <LinkedinLogo className="h-4 w-4" weight="fill" />
              </SocialIcon>
              <SocialIcon href={`mailto:${profile.email}`} label="Email">
                <Mail className="h-4 w-4" />
              </SocialIcon>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-3">
          <GlassCard>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={errors.name?.message}>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </Field>
              </div>
              <Field label="Subject" error={errors.subject?.message}>
                <input
                  {...register("subject")}
                  type="text"
                  placeholder="What's this about?"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                />
              </Field>
              <Field label="Message" error={errors.message?.message}>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Tell me a bit about the opportunity or project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                />
              </Field>

              <button
                type="submit"
                disabled={status === "loading"}
                data-cursor=""
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-7 py-3.5 font-display text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 font-body text-sm text-[var(--success)]"
                >
                  <CheckCircle2 className="h-4 w-4" /> Message sent — thanks for reaching out!
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 font-body text-sm text-red-400"
                >
                  <XCircle className="h-4 w-4" /> {errorMsg}
                </motion.p>
              )}
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block font-body text-xs font-medium uppercase tracking-wide text-[var(--text-secondary)]">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 font-body text-xs text-red-400">{error}</p>}
    </div>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor="VISIT"
      className="glass gradient-border flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
    >
      {children}
    </a>
  );
}
