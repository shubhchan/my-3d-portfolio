# my-3d-portfolio (`shubbyy.com`) — v1

Interactive developer portfolio built with **Vite + React + TypeScript + React Three Fiber + Drei + GSAP + Tailwind CSS**, featuring a custom 3D anime-style cat (`public/cat.glb`) modeled with [Sculta](https://github.com/wrong-nebula/sculta).

## Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **3D & Animation:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP (`ScrollTrigger`)
- **3D Asset Pipeline:** `sculta-3d` (`scripts/cat.sculta` → `public/cat.glb`)

## Project Structure

- `scripts/cat.sculta` — Procedural 3D anime cat source (22 watertight parts)
- `public/cat.glb` — Exported GLB model (216 KB)
- `public/gifs/` — Collected anime reaction GIFs
- `src/components/PortfolioScene.tsx` — Fixed R3F `<Canvas>`, lighting, floating 3D accents, pointer-follow tilt, and GSAP scroll choreography
- `src/App.tsx` — Glassmorphic navbar, Hero, Selected Work, Stack & Craft, and Contact sections

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
