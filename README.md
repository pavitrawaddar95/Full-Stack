# Atlas Catalog

A professional-grade product catalog built with React, Vite, and client-side routing.

## Features

- Modular React component architecture
- Client-side routing with `react-router-dom`
- Responsive catalog, product detail, cart, checkout, and about pages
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

```bash
npm run deploy
```

- Deploy to Netlify with `npm run deploy`
- Deploy to Vercel: `vercel --prod`

## Continuous Integration

This project includes GitHub Actions CI at `.github/workflows/ci.yml` for:

- `npm ci`
- `npm run lint`
- `npm run build`

## Architecture

- `src/App.tsx` — routing and app shell
- `src/routes/` — page modules
- `src/components/` — reusable pieces
- `src/data/products.ts` — product catalog data
- `src/styles/global.css` — shared styling
