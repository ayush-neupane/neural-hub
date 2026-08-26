# Neural Hub — Ayush Neupane's Portfolio

A futuristic, interactive 3D personal portfolio built around a "Neural Hub" aesthetic — dark mode, glass-morphism UI, glowing accents, and buttery-smooth animations.

**Computing & Artificial Intelligence undergraduate bridging technical and business outcomes.**

## Features

- **Interactive 3D Hero** — A live particle network (React Three Fiber) where 140 particles are connected by a proximity-based link mesh. The entire field reacts to your mouse with lerped parallax rotation and an ambient pulse. Performance-optimized: capped device pixel ratio, preallocated GPU buffers, zero per-frame allocations, and additive blending for a neon glow without post-processing.
- **Scroll-Triggered Education Timeline** — GSAP ScrollTrigger drives a glowing gradient spine that draws itself as you scroll, mapping the journey from S.L.C at Trinity International College to the BSc (Hons) Computing program at Islington College / London Metropolitan University.
- **Skills Data Visualization** — Animated capability bars for Python, Java, SQL, HTML/CSS/JS and Power BI, plus glowing badges for four AWS Academy Graduate certifications (Cloud Foundations, Generative AI, Machine Learning, ML for NLP).
- **Glass-morphism Project Modals** — Hover-to-reveal gradient cards for featured builds (Eco-Mart E-Commerce, AI Token & Subscription System, Hospital Inventory & Billing System) with spring-animated case-study modals.
- **Animated Impact Odometers** — Framer Motion count-up stats highlighting business development and event management, including managing 1,000+ attendees at the Futurama Showcase.
- **AI Assistant Terminal** — A mock terminal fixed to the bottom corner with preset prompt chips (`--technical-sales`, `--team-leadership`, `--stack`, `--education`, `--hire`) answered with a typewriter effect.

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| 3D / WebGL | Three.js, @react-three/fiber |
| Animation | GSAP (scroll triggers), Framer Motion (UI micro-interactions & transitions) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
npm run build   # production build
npm run lint    # eslint checks
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts & metadata
│   ├── page.tsx            # Section composition
│   └── globals.css         # Theme tokens, glass utilities, glow effects
├── components/
│   ├── ParticleNetwork.tsx # 3D particle network canvas
│   ├── Hero.tsx            # Landing hero section
│   ├── Navbar.tsx          # Fixed glass navigation bar
│   ├── Timeline.tsx        # Scroll-triggered education timeline
│   ├── Skills.tsx          # Skills viz + AWS certification badges
│   ├── Projects.tsx        # Glass-morphism project cards & modals
│   ├── Impact.tsx          # Animated leadership odometers
│   ├── Terminal.tsx        # Interactive AI assistant terminal
│   └── Footer.tsx
└── lib/
    ├── data.ts             # All site content (edit here to customize)
    └── types.ts            # Shared TypeScript interfaces
```

## Customization

All content — skills, projects, timeline entries, impact stats, and terminal Q&A — lives in [`src/lib/data.ts`](src/lib/data.ts). Edit that single module to make the hub yours.

## License

MIT
