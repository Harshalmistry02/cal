# EduCare Student Portal

Production-ready Next.js 15 student portal with a feature-driven architecture designed for scalability, maintainability, and clean separation of concerns.

## Tech Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Radix UI primitives + custom UI layer

## Quick Start

1. Install dependencies:
   `npm install`
2. Start development server:
   `npm run dev`
3. Run lint checks:
   `npm run lint`
4. Build for production:
   `npm run build`

## Architecture

The codebase follows a feature-oriented SaaS structure:

```
app/
  api/
    student/
  login/
  student/

components/
  ui/                # Shared design-system primitives (framework-agnostic UI)

features/
  student/
    components/      # Student domain presentation components
    data/            # Student domain resource models and mock data
    hooks/           # Student domain state/data hooks
    layout/          # Student shell and navigation

lib/
  utils.ts           # Cross-domain utility helpers
```

## Design Principles

- Feature-first modularity for domain isolation.
- Shared UI primitives under `components/ui` only.
- Route files in `app/` stay thin and compose feature modules.
- Naming consistency: kebab-case files, PascalCase components, `use*` hooks.
- Strict lint/build quality gates enabled for production confidence.
