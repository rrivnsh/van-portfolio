# Muhamad Rivan Sahronie

Personal portfolio and selected software engineering projects. Built with React 19, TypeScript, Tailwind CSS v4, and Vite.

**Live**: [mrivans.my.id](https://mrivans.my.id)

---

## Overview

A clean, responsive personal portfolio focused on clear presentation, accessible layouts, and dependable performance across mobile, tablet, and desktop devices.

- **Frontend**: React 19, TypeScript, Tailwind CSS v4
- **Theming**: Automatic OS-default Light & Dark mode with manual toggle
- **Localization**: Bilingual support (English & Indonesian)
- **Structure**: Modular section architecture with route/section code splitting

---

## Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Framework** | React 19, TypeScript |
| **Styling & Motion** | Tailwind CSS v4, native CSS transitions & scroll |
| **Theming** | CSS custom properties (`prefers-color-scheme` + toggle) |
| **Localization** | i18next, react-i18next |
| **Icons** | Lucide React, React Icons |
| **Bundler & Tooling** | Vite, ESLint |

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- [pnpm](https://pnpm.io/) package manager

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/rrivnsh/van-portfolio.git
cd van-portfolio

# Install dependencies
pnpm install

# Start local development server
pnpm dev

# Create optimized production build
pnpm build

# Preview production build locally
pnpm preview

# Run linting and type check
pnpm lint
npx tsc --noEmit
```

---

## Project Structure

```text
van-portfolio/
├── public/                 # Static assets, robots.txt, sitemap.xml
├── src/
│   ├── assets/             # Project screenshots, avatar, and CV documents
│   ├── components/         # Layout & modular interface components
│   ├── config/             # Project metadata and timeline content
│   ├── context/            # Global theme context
│   ├── hooks/              # Custom navigation and interaction hooks
│   ├── locales/            # Translation files (en, id)
│   ├── sections/           # Page sections (Overview, Projects, Experience, etc.)
│   ├── App.tsx             # Root application component
│   └── main.tsx            # Application entry point
├── package.json
└── vite.config.ts
```

---

## Contact

- **Website**: [mrivans.my.id](https://mrivans.my.id)
- **GitHub**: [@rrivnsh](https://github.com/rrivnsh)
- **LinkedIn**: [linkedin.com/in/rrivnsh](https://linkedin.com/in/rrivnsh)
- **Email**: muhamadrivansahronie@gmail.com
