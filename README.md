<div align="center">

# Sohail Nawaz - Portfolio (Custom CSS)

**Explore selected AI, MCP and full-stack work in a responsive portfolio built with custom CSS.**

[![CI](https://github.com/Sohail-AI-Architect/portfolio_custom_css/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/portfolio_custom_css/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white)](https://portfolio-custom-css-topaz-eta.vercel.app/)
[![Next.js 16.5.3](https://img.shields.io/badge/Next.js-16.5.3-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Custom CSS](https://img.shields.io/badge/Styling-Custom_CSS-1572B6?logo=css3&logoColor=white)](src/app/styles)
[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f)](LICENSE)

[Overview](#overview) | [Featured Projects](#featured-projects) | [Features](#features) | [Architecture](#architecture) | [Quick Start](#quick-start) | [Quality Gates](#quality-gates) | [Deployment](#deployment)

</div>

---

## Try the demo

Follow a featured project from its summary to the running demo, then use the contact section to discuss a similar build. The app requires no provider keys.

[Open the demo](https://portfolio-custom-css-topaz-eta.vercel.app) · [Inspect CI runs](https://github.com/Sohail-AI-Architect/portfolio_custom_css/actions)

## Overview

This repository contains a personal portfolio website for **Sohail Nawaz (AI Architect & Full-Stack Developer)**. It is built with the Next.js App Router and styled entirely with custom CSS (no UI framework), focusing on clear presentation, responsive layout, and maintainable component structure.

The project showcase features real, independently verified repositories instead of placeholder projects. Each project card links to its own GitHub repository and includes a live demo button only when a working public deployment has been verified.

## Live Preview

<div align="center">
  <img src="docs/screenshots/portfolio-live-home.png" alt="Portfolio live home screenshot" width="100%" />
</div>

## Featured Projects

Repositories and live deployments were verified on **December 25, 2026**. Projects without a verified public deployment intentionally show only a source-code link.

| Project | Repository | Live Demo | Stack |
|---|---|---|---|
| **Customer Success Digital FTE** | [hackathon-5](https://github.com/Sohail-AI-Architect/hackathon-5) | Not publicly deployed | FastAPI, PostgreSQL + pgvector, Apache Kafka, RAG |
| **AetherChat** | [fast-api-chatbot](https://github.com/Sohail-AI-Architect/fast-api-chatbot) | [aetherchat-beta.vercel.app](https://aetherchat-beta.vercel.app) | Next.js, FastAPI, Groq, Gemini |
| **Connect Agent MCP Server** | [connect_agent_mcp_server](https://github.com/Sohail-AI-Architect/connect_agent_mcp_server) | Not publicly deployed | Python, OpenAI Agents SDK, MCP, Streamable HTTP, Gemini |
| **TaskFlow** | [hackathon-2-todo-app](https://github.com/Sohail-AI-Architect/hackathon-2-todo-app) | [hackathon-2-todo-app-six.vercel.app](https://hackathon-2-todo-app-six.vercel.app) | Next.js, FastAPI, PostgreSQL (Neon), Tailwind CSS |
| **PlantAI** | [PlantAI](https://github.com/Sohail-AI-Architect/PlantAI) | [strong-mochi-e3869f.netlify.app](https://strong-mochi-e3869f.netlify.app) | Next.js, TypeScript, Supabase, Pl@ntNet |
| **Zyentic Luxury Storefront** | [zentic-luxury-canvas](https://github.com/Sohail-AI-Architect/zentic-luxury-canvas) | [zentic-luxury-canvas.vercel.app](https://zentic-luxury-canvas.vercel.app) | React 19, TanStack Start, FastAPI, SQLite, JWT |

About-section figures use the same verification pass: **77 public repositories** (GitHub API), **6 featured projects**, and **4 verified live demos**.

## Features

| Area | What it includes |
|---|---|
| **Hero & Navigation** | Split, image-free executive hero with a pure HTML/CSS system-status terminal card, availability pill, role line, dual CTAs, faint dot-grid spotlight, and a fixed glass navbar with mobile menu. |
| **About & Statistics** | Concise editorial introduction paired with hairline-divided `77 / 6 / 4` verified metrics set in `tabular-nums`. |
| **Projects Showcase** | Six AI, MCP, and full-stack project cards in a responsive 12-column bento grid, with cursor-tracking spotlight borders, real preview images, technology tags, dedicated repository links, and verified live demo buttons where available. |
| **Skills** | Three categorized rows (`AI & LLMs`, `Backend & Data`, `Frontend & Cloud`) with minimal monospace chips covering Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, pgvector, Apache Kafka, Supabase, MCP, Docker, and more. |
| **Contact (Client-side)** | Two-column dark contact card with copy-to-clipboard email button, GitHub link, and an accessible form with inline validation and mailto handoff to `sohailmahum8@gmail.com` (no fake backend submission). |
| **Responsive UI** | Custom CSS design tokens and responsive rules for desktop, tablet, and mobile screens with reduced-motion support and no animation library. |
| **Quality & CI** | Hygiene checks, linting, TypeScript typecheck, and production build in GitHub Actions. |

## Architecture

```mermaid
flowchart LR
    A["Visitor<br/>Desktop or Mobile"] --> B["Next.js App Router<br/>layout.tsx + page.tsx"]
    B --> C["UI Sections<br/>Hero, About, Projects, Skills, Contact"]
    C --> D["Custom CSS Modules by Section<br/>src/app/styles/*.css"]
    C --> E["Static Assets<br/>public/projects + src/app/fonts"]
    C --> F["Contact Form<br/>Client-side validation + mailto draft"]
    B --> G["Vercel / Node Runtime<br/>Production build output"]
```

## Project Structure

```text
.
|-- .github/workflows/ci.yml      # 3-job CI (hygiene, lint+typecheck, build)
|-- docs/screenshots/             # README preview images
|-- public/
|   `-- projects/                 # Real preview images for featured projects
|-- scripts/
|   `-- ci_hygiene.py             # UTF-8/LF/whitespace/conflict/secret checks
|-- src/
|   |-- app/
|   |   |-- layout.tsx            # Root layout + metadata
|   |   |-- page.tsx              # Home page composition
|   |   |-- globals.css           # Global base styles
|   |   `-- styles/               # Section-level custom CSS
|   `-- components/               # Reusable UI sections/components
|-- .editorconfig
|-- .gitattributes
|-- LICENSE
|-- next.config.mjs
|-- package.json
`-- tsconfig.json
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

- **License:** MIT - see [LICENSE](LICENSE)
- **Author:** Sohail Nawaz ([Sohail-AI-Architect](https://github.com/Sohail-AI-Architect))

---

<div align="center">
Built with <strong>Next.js</strong>, <strong>TypeScript</strong>, and <strong>custom CSS</strong>.
</div>
