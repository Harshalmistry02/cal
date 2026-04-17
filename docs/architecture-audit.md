# EduCare Architecture Audit Summary

Date: 2026-04-16
Project: educare-student-portal

## Scope

This audit covered:

- Unused files, functions, components, and dependencies
- Naming and structure consistency
- Separation of concerns and folder ownership
- Production readiness validation with lint and build checks

## Final Architecture

```text
app/
  api/
    student/
      route.ts
      [...slug]/route.ts
  login/
    page.tsx
  student/
    layout.tsx
    loading.tsx
    page.tsx
    attendance/page.tsx
    batch/page.tsx
    dashboard/page.tsx
    doubts/page.tsx
    doubts/history/page.tsx
    fees/page.tsx
    homework/page.tsx
    notes/page.tsx
    notices/page.tsx
    subjects/page.tsx
    syllabus/page.tsx
    tests/page.tsx
    timetable/page.tsx

components/
  ui/
    badge.tsx
    button.tsx
    card.tsx
    input.tsx
    label.tsx
    progress.tsx
    sheet.tsx
    skeleton.tsx
    sonner.tsx
    table.tsx
    textarea.tsx

features/
  student/
    components/
      bar-chart-card.tsx
      metric-card.tsx
      page-header.tsx
      resource-state.tsx
      subject-pill.tsx
    data/
      student-resource-data.ts
    hooks/
      use-student-resource.ts
    layout/
      app-shell.tsx
      navigation.ts

lib/
  utils.ts
```

## Boundary Rules Applied

- app/: routing and orchestration only
- components/ui/: shared design system primitives only
- features/student/: student domain logic, data, and presentation
- lib/: cross-domain utility helpers only

## Naming and Consistency

- Feature names are explicit and domain based
- Vague folder names were removed
- Kebab-case file names retained
- Hook naming remains useX pattern
- Package name updated from ai-studio-applet to educare-student-portal

## Dead Code and Redundancy Removed

Deleted or replaced:

- hooks/use-mobile.ts
- hooks/use-student-resource.ts (moved into feature module)
- lib/student-data.ts (moved into feature module)
- components/student/* (moved)
- components/rewire/* (moved)
- components/ui/form.tsx
- .eslintrc.json
- stale empty folder: app/api/student/dashboard/

Trimmed unused exports from shared UI modules:

- components/ui/badge.tsx
- components/ui/button.tsx
- components/ui/card.tsx
- components/ui/sheet.tsx
- components/ui/table.tsx

## Dependency Audit

### Removed dependencies

- @google/genai
- @hookform/resolvers
- react-hook-form
- zod
- motion
- @tailwindcss/typography
- firebase-tools
- tw-animate-css

### Kept dependencies and usage map

- @radix-ui/react-dialog: used in components/ui/sheet.tsx
- @radix-ui/react-label: used in components/ui/label.tsx
- @radix-ui/react-progress: used in components/ui/progress.tsx
- @radix-ui/react-slot: used in components/ui/button.tsx
- class-variance-authority: used in components/ui/badge.tsx, components/ui/button.tsx, components/ui/sheet.tsx
- clsx: used in lib/utils.ts
- tailwind-merge: used in lib/utils.ts
- lucide-react: used in feature layout/components and multiple route pages
- sonner: used in app/layout.tsx and app/login/page.tsx
- tailwindcss: imported in app/globals.css
- @tailwindcss/postcss and autoprefixer: used in postcss.config.mjs
- postcss: required by postcss pipeline
- next/react/react-dom: framework runtime core

## Configuration Hardening

- next.config.ts: removed lint bypass and unused transpilePackages override
- eslint.config.mjs: removed unused path boilerplate and standardized formatting
- tsconfig.json: removed deprecated compiler option baseUrl

## Validation

Executed successfully:

- npm run lint
- npm run build

Build summary:

- Next.js 15.5.15 build completed
- Lint and type checks passed
- Student routes and API routes generated successfully

## Notes

- Unrelated deletions under design/* were left untouched because they were outside this audit scope.
- README.md was rewritten to reflect production architecture and operating conventions.
