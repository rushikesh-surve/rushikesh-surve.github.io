# Rushikesh Surve — Dynamic CV & Portfolio

Live site: [https://rushikesh-surve.github.io](https://rushikesh-surve.github.io)

A lightweight, single-page dynamic CV built to give recruiters and hiring engineers a fast, readable overview of my backend engineering experience, projects, skills, and education — without opening a PDF.

## Stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS v4** with semantic light/dark CSS custom properties
- **lucide-react** icons
- **Native HTML `<dialog>`** modal for accessible project inspection
- **GitHub Actions** + **GitHub Pages** (`lint` + `typecheck` + `build` gates on Node 22)

## Structure

```text
src/
  data/          # Typed CV content (profile, experience, projects, skills, education)
  components/
    ui/          # Owned reusable primitives (Badge, Card, Dialog)
    sections/    # Hero, Experience, Projects, Skills, Education
  hooks/         # useTheme (localStorage + prefers-color-scheme sync)
  lib/           # Pure project filter helpers and cn() class-merging utility
  App.tsx        # Single-page layout shell
```

## Updating Content

All CV data lives in typed modules under `src/data/` conforming to `src/data/types.ts`. Updating an entry or adding a project automatically updates the rendered sections and category filter chips.

## Local Development

```bash
npm ci
npm run dev      # Start local dev server
npm run lint     # Run ESLint
npm run build    # Typecheck (tsc -b) and build production bundle to dist/
npm run preview  # Preview production build locally
```

## Deployment

Pushes to `master` trigger `.github/workflows/deploy.yml`, which runs `npm ci`, `npm run lint`, and `npm run build` before publishing `dist/` via GitHub Pages.
