# Atlas Catalog

A professional-grade product catalog built with React, Vite, and client-side routing.

## Features

- Modular React component architecture
- Client-side routing with `react-router-dom`
- Responsive catalog, product detail, and about pages
- Lazy-loaded route bundles and optimized assets
- Production build ready for Vercel, Netlify, or Render

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

- Deploy to Vercel: `vercel --prod`
- Deploy to Netlify: connect repo and use `npm run build`

## Architecture

- `src/App.tsx` — routing and app shell
- `src/routes/` — page modules
- `src/components/` — reusable pieces
- `src/data/products.ts` — product catalog data
- `src/styles/global.css` — shared styling
