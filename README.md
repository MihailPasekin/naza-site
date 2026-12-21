# Build-Optimum: construction company landing page

Single-page corporate site with a layered parallax hero and scroll-reveal animations, built from a Figma design. The interface is in Russian.

**Live demo:** [naza-site.vercel.app](https://naza-site.vercel.app)

![Hero section](docs/hero.jpg)

| About | Services |
| --- | --- |
| ![About section](docs/about.jpg) | ![Services section](docs/specialization.jpg) |

## Stack

- **Next.js 16** (App Router) and **React 19** with the React Compiler
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** for parallax and reveal animations
- Deployed on **Vercel**

## Structure

```text
src/
├── app/
│   ├── layout.tsx         # fonts, metadata
│   └── page.tsx           # page sections
└── components/
    ├── ParallaxHero.tsx   # layered scroll-driven hero
    ├── Reveal.tsx         # reusable reveal-on-scroll wrapper
    └── Header.tsx
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.
