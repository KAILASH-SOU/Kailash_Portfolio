# kailash.dev — Developer Portfolio

High-signal developer portfolio for **Kailash Choudhari** targeting Software Development Engineer (SDE), Systems/Backend, and AI Engineer roles.

## Stack

- **Framework:** Next.js (App Router, static export) + TypeScript
- **Styling:** Tailwind CSS v4 with centralized design tokens (`src/app/globals.css`)
- **Motion:** Framer Motion micro-interactions (`prefers-reduced-motion` aware)
- **Icons:** Lucide React
- **Typography:** Geist Sans + Geist Mono (`geist`)

## Quick Updates (< 30 seconds)

- **All copy, projects, benchmarks, skills & links:** edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
  - Add a project by appending to `projects`.
  - Toggle project visibility via `visible: true | false` (empty placeholder repos stay ready in the file with `visible: false` until code is pushed).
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
