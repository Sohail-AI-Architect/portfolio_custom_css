<div align="center">

# Sohail Nawaz ? Portfolio (Custom CSS)

**A clean, responsive personal portfolio built with Next.js, TypeScript, and handcrafted custom CSS ? showcasing projects, skills, and contact in a fast, production-ready single-page experience.**

[![CI](https://github.com/Sohail-AI-Architect/portfolio_custom_css/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/portfolio_custom_css/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white)](https://portfolio-custom-css-topaz-eta.vercel.app/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Custom CSS](https://img.shields.io/badge/Styling-Custom_CSS-1572B6?logo=css3&logoColor=white)](src/app/styles)
[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f)](LICENSE)

[Overview](#overview) ? [Features](#features) ? [Architecture](#architecture) ? [Quick Start](#quick-start) ? [Quality Gates](#quality-gates) ? [Deployment](#deployment)

</div>

---

## Overview

This repository contains a personal portfolio website for **Sohail Nawaz (AI Architect & Full-Stack Developer)**. It is built with the Next.js App Router and styled entirely with custom CSS (no UI framework), focusing on clear presentation, responsive layout, and maintainable component structure.

## Live Preview

<div align="center">
  <img src="docs/screenshots/portfolio-live-home.png" alt="Portfolio live home screenshot" width="100%" />
</div>

## Features

| Area | What it includes |
|---|---|
| **Hero & Navigation** | Centered, image-free executive hero with an animated role switcher, availability pill, dual CTAs, and floating glass tech-stack pills; responsive navbar and mobile menu toggle. |
| **Projects Showcase** | Project cards with image, description, and technology tags (custom CSS grid layout). |
| **Skills & About** | Skills/technology overview and a concise professional introduction. |
| **Contact (Client-side)** | Accessible contact form with inline validation and a mailto-based handoff to `sohailmahum8@gmail.com` (no fake backend submission). |
| **Responsive UI** | Custom CSS responsive rules for desktop, tablet, and mobile screens. |
| **Quality & CI** | Hygiene checks, linting, TypeScript typecheck, and production build in GitHub Actions. |

## Architecture

```mermaid
flowchart LR
    A["Visitor<br/>Desktop or Mobile"] --> B["Next.js App Router<br/>layout.tsx + page.tsx"]
    B --> C["UI Sections<br/>Hero, Projects, Skills, Contact, About"]
    C --> D["Custom CSS Modules by Section<br/>src/app/styles/*.css"]
    C --> E["Static Assets<br/>public/images and fonts"]
    C --> F["Contact Form<br/>Client-side validation + mailto draft"]
    B --> G["Vercel / Node Runtime<br/>Production build output"]
```

## Project Structure

```text
.
??? .github/workflows/ci.yml      # 3-job CI (hygiene, lint+typecheck, build)
??? public/                       # Static images/assets
??? scripts/
?   ??? ci_hygiene.py             # UTF-8/LF/whitespace/conflict/secret checks
??? src/
?   ??? app/
?   ?   ??? layout.tsx            # Root layout + metadata
?   ?   ??? page.tsx              # Home page composition
?   ?   ??? globals.css           # Global base styles
?   ?   ??? styles/               # Section-level custom CSS
?   ??? components/               # Reusable UI sections/components
??? .editorconfig
??? .gitattributes
??? LICENSE
??? next.config.mjs
??? package.json
??? tsconfig.json
```

## Quick Start

### Prerequisites
- Node.js 20+ (recommended)
- npm 10+

### Run locally

```bash
git clone https://github.com/Sohail-AI-Architect/portfolio_custom_css.git
cd portfolio_custom_css
npm ci
npm run dev
```

Open `http://localhost:3000`.

### Production build

```bash
npm run build
npm run start
```

## Quality Gates

Run the same checks used by CI:

```bash
python scripts/ci_hygiene.py
npm run lint
npm run typecheck
npm run build
```

CI workflow (`.github/workflows/ci.yml`) runs 3 jobs:
1. **Repository hygiene**
2. **Lint & typecheck**
3. **Production build**

## Deployment

This project is optimized for **Vercel** (recommended for Next.js).

1. Import the GitHub repository into Vercel.
2. Use the default Next.js build settings (`npm run build`).
3. Deploy and set the production URL in the GitHub repository About section.

**Live production URL:** https://portfolio-custom-css-topaz-eta.vercel.app/

## License & Author

- **License:** MIT ? see [LICENSE](LICENSE)
- **Author:** Sohail Nawaz ([Sohail-AI-Architect](https://github.com/Sohail-AI-Architect))

---

<div align="center">
Built with <strong>Next.js</strong>, <strong>TypeScript</strong>, and <strong>custom CSS</strong>.
</div>
