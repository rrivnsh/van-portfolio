# Muhamad Rivan Sahronie — Portfolio Website

A personal portfolio website built with React 19, TypeScript, Tailwind CSS v4, and Vite. Designed with an editorial aesthetic, smooth scroll orchestration, bilingual localization, and full responsive support across desktop, tablet, and mobile devices.

Live Website: [rivan.me](https://rivan.me)

---

## Highlights & Features

- **Performance & Standards**: Achieved 100/100 across Accessibility, Best Practices, SEO, and Agentic Browsing in Google Lighthouse audits.
- **Scroll & Animation Orchestration**: Built-in Lenis smooth scrolling paired with GSAP and Motion for fluid section transitions without layout shifts.
- **Bilingual Localization (i18n)**: Instant switching between English and Indonesian with natural, industry-standard tech terminology.
- **Full Responsiveness**: Tested across mobile (390px), tablet (820px), and desktop viewports with zero horizontal overflow.
- **Accessibility & Motion Preference**: Native support for `prefers-reduced-motion`, high-contrast text ratios, and full keyboard navigation.
- **Featured Works**: Detailed case studies and technical documentation for projects including Tavio.id (production e-commerce), BabyGrowth (Bangkit 2024 Best Capstone Product), and SixSafe.id (cybersecurity training portal).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19, TypeScript |
| **Styling & Design Tokens** | Tailwind CSS v4, CSS Variables |
| **Animation & Motion** | Motion, GSAP (ScrollTrigger), Lenis |
| **Internationalization** | i18next, react-i18next |
| **Icons & UI** | Lucide React, React Icons |
| **Build & Tooling** | Vite (Rolldown), ESLint |

---

## Project Structure

```text
van-portfolio/
├── public/                 # Static assets, robots.txt, sitemap.xml, .well-known/ard.json
├── src/
│   ├── assets/             # Project screenshots, profile images, and CVs
│   ├── components/         # Global layout components (Navbar, Footer, Modal, etc.)
│   │   └── bits/           # Reusable micro-animations & visual components
│   ├── config/             # Project data, experience milestones, and links
│   ├── context/            # Global theme and application state
│   ├── hooks/              # Custom hooks (navigation, clock, etc.)
│   ├── locales/            # i18n translation dictionaries (en, id)
│   ├── sections/           # Core page sections (Hero, Works, Experience, Skills, Education, Contact)
│   ├── types.d.ts          # TypeScript global declarations
│   ├── App.tsx             # Main page container and flow
│   └── main.tsx            # React application entry point
├── package.json
├── vite.config.ts          # Vite build, chunk splitting, and plugin config
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- [pnpm](https://pnpm.io/) package manager

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/rrivnsh/van-portfolio.git
cd van-portfolio
pnpm install
```

### Development

Start the local development server:

```bash
pnpm dev
```

### Production Build

Create an optimized production bundle:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

### Code Quality & Type Check

Run ESLint and TypeScript validation:

```bash
pnpm lint
npx tsc --noEmit
```

---

## Lighthouse Benchmark

Audited with Google Lighthouse 13:

- **Accessibility**: 100 / 100
- **Best Practices**: 100 / 100
- **SEO**: 100 / 100
- **Agentic Browsing**: 100 / 100

---

## Contact & Connect

- **Name**: Muhamad Rivan Sahronie
- **Role**: Software Engineer & Web Developer
- **Location**: Bandung, West Java, Indonesia
- **Email**: muhamadrivansahronie@gmail.com
- **GitHub**: [@rrivnsh](https://github.com/rrivnsh)
- **LinkedIn**: [linkedin.com/in/rrivnsh](https://linkedin.com/in/rrivnsh)
