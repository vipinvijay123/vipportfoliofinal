# Vipin Vijay — Portfolio

A production-ready Next.js 15 portfolio built with TypeScript, Tailwind CSS,
Framer Motion, GSAP + ScrollTrigger, and Lenis smooth scroll. Content is
sourced directly from the resume — nothing fabricated.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- Framer Motion (reveals, cursor, loader) + GSAP/ScrollTrigger (registered and
  synced to Lenis, ready for any additional scroll-pinned work)
- Lenis smooth scroll
- React Hook Form + Zod (contact form validation)
- Resend (contact form email delivery)
- Vercel Analytics + Speed Insights
- lucide-react + @phosphor-icons/react (brand logos — GitHub/LinkedIn — come
  from Phosphor since recent lucide-react releases dropped brand icons)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY etc. (see below)
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # run the production build locally
```

## Contact form setup

The form posts to `/api/contact`, which sends email via **Resend**.

1. Create a free account at https://resend.com
2. Verify a sending domain (or use their shared `onboarding@resend.dev` for
   testing — fine for development, not for production).
3. Generate an API key and set these in your environment (locally in
   `.env.local`, and in your Vercel project's Environment Variables):

   ```
   RESEND_API_KEY=your_key_here
   CONTACT_TO_EMAIL=vipinvijayeec@gmail.com
   CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
   ```

**No secrets are hardcoded anywhere in the codebase** — everything routes
through environment variables, and `.env*` is gitignored by default.

### EmailJS fallback

If you'd rather not use Resend, swap the `fetch("/api/contact")` call in
`src/components/sections/Contact.tsx` for the EmailJS browser SDK
(`emailjs-com`), using your EmailJS service ID, template ID, and public key as
env vars prefixed `NEXT_PUBLIC_` (client-exposed by design in EmailJS's model).
The form's validation, loading/success/error states, and double-submit
protection all stay exactly as they are — only the send call changes.

## Known gaps — please fill these in

The build brief listed four projects: **Telemedicine Platform, EcoMap Nexus,
Portfolio Website, Job Automation System**. The resume only has verifiable
details for the SIH telemedicine hackathon project and two other hackathon
builds (E-Commerce Simulator, Street Food Connect). Rather than invent
architecture, challenges, or "what I learned" copy for projects with no
source material, two entries are intentionally left as honest placeholders:

- **EcoMap Nexus** — needs real overview/problem/stack/features copy
- **Job Automation System** — same

Edit `src/lib/data.ts` → the `projects` array → fill in the `overview`,
`problem`, `goal`, `features`, `architecture`, `challenges`, `learned`,
`future`, `github`, and `demo` fields for those two entries once you have the
real details, and flip `status` to `"Complete"` if applicable.

## Design system (locked)

All tokens live in `src/app/globals.css` and are used verbatim across every
section — no ad hoc colors or fonts elsewhere in the codebase:

| Token | Value |
|---|---|
| Background | `#030305` |
| Primary text | `#FFFFFF` |
| Secondary text | `#D5D5D5` |
| Accent | `#8A63F8` |
| Success | `#00FF88` |
| Glass background | `rgba(20,20,25,.4)` |
| Glass border | `rgba(255,255,255,.08)` |
| Accent gradient | `linear-gradient(135deg,#8A63F8,#5C43FA)` |
| Display font | Outfit |
| Body font | Inter |

## Structure

```
src/
  app/
    layout.tsx        Root layout, fonts, providers
    page.tsx           Section order for the home page
    not-found.tsx      404 page, inherits Hero design language
    api/contact/route.ts   Resend email endpoint
  components/
    layout/            Navbar, Footer, Loader, CustomCursor, SmoothScroll
    sections/          Hero, About, Experience, Projects, Skills, TechStack,
                        Certifications, Services, Resume, Contact
    ui/                Reveal, SectionHeading, GlassCard — shared primitives
  lib/
    data.ts            All resume content — single source of truth
    utils.ts           cn() class merge helper
```

## A note on scope

A couple of items from the original brief were deliberately scaled back so
the delivered code stays real and working rather than aspirational:

- **Three.js / React Three Fiber** are installed and ready to use, but no
  bespoke 3D scene was built without a concrete spec for what it should show —
  a directionless 3D hero often reads as decoration rather than craft. The
  dependencies are in `package.json` if you want to add one.
- **shadcn/ui** components weren't scaffolded via its CLI (that requires
  fetching from its registry, unavailable in the sandbox this was built in) —
  the existing hand-built components already follow the same composition
  pattern, so add shadcn components with `npx shadcn@latest add <component>`
  once you're in your own environment, if you want them.

Everything else in the brief — Hero (video, glass nav, gradient overlay,
locked palette), loading screen with percentage counter, custom cursor with
magnetic hover states, all 10 content sections, working contact form,
resume download, 404 page, responsive layout, and accessibility floor
(focus states, `prefers-reduced-motion` support) — is implemented and
building cleanly (`tsc --noEmit` and `eslint` both pass with zero errors).

## Deployment (Vercel)

```bash
npx vercel
```

or connect the GitHub repo directly in the Vercel dashboard. Set the three
environment variables from `.env.example` in the Vercel project settings
before your first production deploy — without them the contact form will
return a clear "not configured yet" error instead of failing silently.
