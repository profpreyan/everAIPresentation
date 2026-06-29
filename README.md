# CandyAI Application — AI Filmmaker Workflow Presentation

A 15-slide cinematic web presentation showcasing Preyan Mehta's AI video pipeline, aligned with the CandyAI / EverAI AI Video R&D Specialist role. Built in Next.js 16 + TypeScript + Tailwind CSS 4.

## Design system
- Pure red / black / white palette (`#050505` / `#e11d2a` / `#f5f5f5`)
- Glass morphism + neumorphism on dark surfaces
- Bebas Neue display font + Inter body font
- Film grain, vignette, scan-line, pulse-red micro animations

## Run locally

```bash
# Install bun if you don't have it:  https://bun.sh
bun install
bun run dev
# Open http://localhost:3000
```

Or with npm:

```bash
npm install
npm run dev
```

## Navigation

- **Arrow keys** ← / →  — previous / next slide
- **Space** — next slide
- **Home / End** — first / last slide
- **Mouse wheel** — scroll through slides
- **Dot navigation** at the bottom — jump to any slide

## Slide structure (15 slides)

| #   | Slide                    | File                                              |
| --- | ------------------------ | ------------------------------------------------- |
| 1   | Cover                    | `src/components/slides/slide-01-cover.tsx`         |
| 2   | About Preyan Mehta       | `src/components/slides/slide-about-me.tsx`         |
| 3   | Track Record             | `src/components/slides/slide-experience.tsx`       |
| 4   | Role Fit (you vs brief)  | `src/components/slides/slide-03-why-me.tsx`        |
| 5   | 10-step Workflow Overview| `src/components/slides/slide-04-workflow-overview.tsx` |
| 6   | Pre-Production (Steps 1-3)| `src/components/slides/slide-05-pre-production.tsx` |
| 7   | Generation (Steps 4-7)   | `src/components/slides/slide-06-generation.tsx`    |
| 8   | Post (Steps 8-10)        | `src/components/slides/slide-07-post-production.tsx` |
| 9   | Tool Stack               | `src/components/slides/slide-08-tool-stack.tsx`    |
| 10  | Anvi (YouTube embed)     | `src/components/slides/slide-anvi-intro.tsx`       |
| 11  | Anvi Case Study          | `src/components/slides/slide-10-anvi-case.tsx`     |
| 12  | Radhi (Instagram embed)  | `src/components/slides/slide-radhi-intro.tsx`      |
| 13  | Radhi Case Study         | `src/components/slides/slide-12-radhi-case.tsx`    |
| 14  | Why CandyAI Fit          | `src/components/slides/slide-13-why-candy.tsx`     |
| 15  | Closing / Contact        | `src/components/slides/slide-close.tsx`            |

## Editing content

Every slide is a standalone `.tsx` file. To change text, edit the relevant slide file directly. To reorder, edit the `slides` array in `src/app/page.tsx`.

## Embeds

- **Anvi YouTube** — `https://youtu.be/dZEevbcDYHA` (edit iframe `src` in `slide-anvi-intro.tsx`)
- **Radhi Instagram** — `https://www.instagram.com/reel/DYC3iEBMrMl/` (edit iframe `src` in `slide-radhi-intro.tsx`)

## Deploy

This is a standard Next.js 16 app — deploy to Vercel, Netlify, or any Node host.

```bash
bun run build
bun run start
```

## Tech stack
- Next.js 16 (App Router, Turbopack)
- TypeScript 5
- Tailwind CSS 4 + shadcn/ui
- Framer Motion (available, not heavily used)
- Lucide React icons
