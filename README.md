# Kiteway Media — Next.js + WebGL + Motion

Production-ready Next.js App Router migration of the **KITEWAY MEDIA** landing page (`Plan. Create. Grow.`), featuring a Three.js / React Three Fiber WebGL hero, Motion for React (`motion/react`) DOM animations, and Tailwind CSS v4.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** (`@tailwindcss/postcss`) with `next/font/google` (`Space Grotesk` & `IBM Plex Mono`)
- **Three.js**, **@react-three/fiber**, **@react-three/drei** for the 3D paper-plane hero
- **Motion for React** (`motion/react`) for masked word-by-word heading reveals and staggered entrances

## Getting Started (pnpm)

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `pnpm dev` — Start development server with Turbopack
- `pnpm typecheck` — Run TypeScript (`tsc --noEmit`)
- `pnpm lint` — Run Next.js ESLint
- `pnpm build` — Build for production
- `pnpm start` — Start the production server

## Deployment

Build and run on any Node.js host or Vercel:

```bash
pnpm build
pnpm start
```

## Replacing Placeholders

### 1. Official Logo
The current project uses an inline SVG paper-plane mark (`Plane` + `KITEWAY MEDIA` wordmark) in `src/components/ui/Icons.tsx` (`Logo` component). Replace the `<Logo />` implementation in `src/components/ui/Icons.tsx` (and `public/favicon.png` if needed) when your official logo asset is ready.

### 2. Contact & Social Details
Update the placeholder values (`[Email address]`, `[Phone number]`, `[City, country]`, `[Profile link]`) in:
- `src/data/site.ts` (`CONTACT_DETAILS`)
- `src/components/sections/FooterSection.tsx`

### 3. Editable Content
All navigation, hero copy, marquee words, services, sample projects, benefits, process stages, and testimonial placeholders live in `src/data/site.ts`.
