# Blessed Fingaz LLC — Official Website

A modern, multi-page, mobile-responsive React website for **Blessed Fingaz LLC**, an independent boutique hair salon located at **2739 NC-55 Ste 208, Cary, NC 27519**.

## Business Details Used

- **Business Name:** Blessed Fingaz LLC
- **Category:** Independent Hair Salon
- **Address:** 2739 NC-55 Ste 208, Cary, NC 27519, United States
- **Phone:** [+1 (919) 396-8118](tel:+19193968118)
- **Service Area:** Cary & Morrisville, NC
- **Coordinates:** `35.7855638, -78.871416`

## Pages & Features

- **Home (`/`)** — Editorial hero with location & contact bar, brand philosophy pillars, signature services preview, studio story split section, lookbook preview, and booking call-to-action.
- **Services (`/services`)** — Filterable service menu across protective styles, locs, silk press, natural styling, and scalp care rituals, with custom quote inquiry links.
- **Gallery (`/gallery`)** — Filterable lookbook grid with full-screen keyboard-accessible lightbox modal.
- **About (`/about`)** — Studio philosophy, core standards, local Cary/Morrisville overview, and visit FAQs.
- **Contact (`/contact`)** — Click-to-call phone link, Google Maps directions, embedded interactive map, and validated appointment request form.
- **Custom Logo & Favicon** — Bespoke interlaced **BF** monogram SVG mark (`src/components/Logo.jsx` and `public/favicon.svg`).
- **Precision Navigation** — Sticky 3-column desktop grid navbar for dead-center link alignment, smooth frosted-glass scroll transition, and accessible mobile drawer menu with scroll lock.

## Tech Stack

- **React 18** + **Vite 6**
- **React Router v6** (multi-page client-side routing with SPA fallback in `vercel.json`)
- **Lucide React** icons
- Custom modular CSS design system (`src/styles/tokens.css`, `global.css`, `components.css`)
- Typography: **Cormorant Garamond** & **Plus Jakarta Sans**

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on GitHub (for example, `blessed-fingaz-llc`).
2. Add the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/blessed-fingaz-llc.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

### Option A: Vercel Dashboard (Recommended with GitHub)
1. Go to [vercel.com/new](https://vercel.com/new) and import your `blessed-fingaz-llc` GitHub repository.
2. Vercel auto-detects **Vite** using `vercel.json` (`npm run build`, output directory `dist`, SPA rewrites enabled for direct route loads on `/services`, `/gallery`, `/about`, and `/contact`).
3. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```
