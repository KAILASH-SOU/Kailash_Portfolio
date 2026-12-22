# kailash.dev — Developer Portfolio

High-signal developer portfolio for **Kailash** targeting Software Development Engineer (SDE), Backend, AI, and Systems roles.

## Stack

- **Framework:** Next.js (App Router, static export) + TypeScript
- **Styling:** Tailwind CSS v4 with centralized design tokens (`src/app/globals.css`)
- **Motion:** Framer Motion micro-interactions (`prefers-reduced-motion` aware)
- **Icons:** Lucide React
- **Typography:** Geist Sans + Geist Mono (`geist`)

## Quick Updates (< 30 seconds)

- **All copy, projects, experience, achievements, skills & links:** edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Resume PDF:** replace [`public/resume.pdf`](public/resume.pdf) with your latest PDF.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

Static output is emitted to `out/`, ready for zero-config deployment on **Vercel**, **Cloudflare Pages**, or **GitHub Pages** (set `NEXT_PUBLIC_BASE_PATH=/repo-name` for GitHub Pages project sites, and `NEXT_PUBLIC_SITE_URL` for canonical OpenGraph URLs).
