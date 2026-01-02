# React Portfolio Starter

Opinionated React + Vite starter for a job-ready portfolio. It ships a polished layout with focus toggles, curated project cards, and sections for experience, skills, and playbooks so you can swap in your own story quickly.

## Features
- React 19, TypeScript, and Vite for fast local iteration and static hosting.
- Focus toggles (frontend, product, platform) that filter projects and adjust messaging.
- Ready-made sections: hero, projects, experience timeline, skills grid, playbooks, and a contact call-to-action.
- Data-driven content from `src/data.ts` plus a single email/resume hook in `src/App.tsx`.
- Pure CSS styling in `src/style.css` with no external UI library lock-in.

## Getting Started
1) Install dependencies: `npm install`
2) Start the dev server: `npm run dev` (defaults to http://localhost:5173)
3) Build for production: `npm run build`
4) Preview the production build: `npm run preview`

Node 18+ is recommended (Vite 7 requires it).

## Customization
- Content: edit `src/data.ts` to replace focus areas, projects, experience entries, skills, signals, and playbooks.
- Contact: update `contactEmail` in `src/App.tsx` to point to your inbox.
- Resume: drop your PDF at `public/resume.pdf` so the "Download resume" button works.
- Styling: tweak colors, spacing, and layout in `src/style.css` to match your personal brand.

## Deployment
`npm run build` outputs static assets in `dist/`. Deploy that folder to any static host (Netlify, Vercel, GitHub Pages, S3/CloudFront, etc.). If you use CI/CD, cache `node_modules`, run the build step, and publish `dist/` as the artifact.
