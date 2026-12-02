# Vedansh Gupta® — Personal Portfolio

A Gen-Z creative-professional single-page portfolio built with React, TypeScript and Vite.

## Visual direction

- Warm off-white / paper background
- Ink-black typography
- Acid-lime highlights
- Electric cobalt-blue accents
- Editorial typography, bold project cards, subtle motion and a responsive portrait-led hero

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing

1. Add your professional email and phone number in `src/data/portfolio.ts` (the contact section currently shows the verified LinkedIn and GitHub links only).
2. Add your final resume PDF at `public/Vedansh-Gupta-Resume.pdf` and add a resume link/button in `src/components/Hero.tsx`.
3. Add actual certificate images and verified research/publication details when available. The site intentionally does not invent awards, certificates or publications.
4. Review project descriptions and experience wording for accuracy.
5. Run `npm run build` and fix any reported errors before deploying.

## Hero note

The hero uses the custom rendered portrait artwork supplied for this project, layered with CSS perspective, orbital graphics, lighting and pointer-responsive parallax. It is not a rigged `.glb` model or a full WebGL character. The lightweight version is intended to be fast and easy to deploy.
