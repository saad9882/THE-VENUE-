# The VENUE — Coffee & Workspace Cafe

A modern, fully responsive React website for **The VENUE**, a specialty coffee and workspace cafe in Lisbon. Built with React, Tailwind CSS v4, and GSAP animations.

## Features

- **Splash screen** — Full-screen `splash.png` fades out after exactly 2 seconds (GSAP timeline)
- **Hamburger navigation** — Full-screen overlay menu on all devices
- **Hero** — Parallax cafe interior with CTA to menu
- **Parallax sections** — About & Workspace with scroll-driven depth
- **Workspace amenities** — Icons for laptop-friendly, Wi-Fi, charging, pets, seating, and more
- **Text-based menu** — Hot drinks, cold drinks, food & sweets
- **Footer** — Location, hours, social links, payment methods

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Assets

Place or replace images in `public/`:

| File | Usage |
|------|--------|
| `splash.png` | Splash screen (required name) |
| `hero-cafe.jpg` | Hero background |
| `about-bg.jpg` | About parallax |
| `workspace-bg.jpg` | Workspace parallax |

Sample cafe images are included; swap them with your own photography for production.

## Color Palette

| Name | Hex | Usage |
|------|-----|--------|
| Deep Mocha | `#3c2415` | Primary text, dark accents |
| Creamy Latte | `#f7f3ed` | Main background |
| Light Hazelnut | `#ede6da` | Cards, secondary surfaces |
| Toasted Almond | `#c9a96e` | Buttons, highlights |

## Tech Stack

- React 19 (functional components, hooks)
- Vite 8
- Tailwind CSS v4
- GSAP 3 (timelines, ScrollTrigger, parallax)

## Project Structure

```
src/
├── components/     # UI sections (Hero, Menu, Footer, etc.)
├── constants/      # Menu data, amenities, nav links
├── hooks/          # useGsapReveal, useParallax
└── App.jsx         # Root layout & splash state
```
