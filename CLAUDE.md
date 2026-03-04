# CLAUDE.md — @open/ui-kit

## Project
UI kit library. Terminal aesthetic. Tailwind + Framer Motion + Lucide.

## Structure
- `src/primitives/` — Base reusable components
- `src/landing/` — Landing-page-specific components
- `src/app/` — Webapp components (empty for now)
- `src/tokens/` — Design tokens
- `src/themes/` — Theme provider + CSS variable injection

## Component Pattern
Each component lives in `Category/ComponentName/`:
- `ComponentName.tsx` — Component with typed props + JSDoc
- `ComponentName.stories.tsx` — Storybook story with autodocs
- `index.ts` — Barrel re-export

## Rules
- Colors MUST use CSS variables with fallbacks: `var(--ui-background, #0B0B0C)`
- All animations via Framer Motion (not CSS animations)
- Icons from lucide-react only
- Export every prop type alongside the component
- No hardcoded content — everything via props
- Tailwind classes only, no inline styles except CSS vars

## Commands
- `npm run build` — Build library
- `npm run storybook` — Dev Storybook
- `npm run build-storybook` — Static Storybook build
