# AGENTS.md — @open/ui-kit

## Overview
UI component library for OPEN/ ecosystem. Terminal aesthetic, dark-first, Tailwind CSS.

## Architecture
- `src/tokens/` — Design tokens (colors, typography, spacing, animations)
- `src/themes/` — Theme system (CSS variables, React context)
- `src/primitives/` — Base components (Button, Section, Modal, Badge)
- `src/landing/` — Landing page components (Header, Hero, Footer, PricingCard, FAQ, CookieBanner)
- `src/app/` — Webapp components (placeholder)

## Conventions
- Each component: `ComponentName/ComponentName.tsx` + `index.ts` + `ComponentName.stories.tsx`
- All colors via CSS variables (`var(--ui-*)`) with hardcoded fallbacks
- Framer Motion for animations
- Lucide React for icons
- Export types alongside components

## Adding Components
1. Create folder in appropriate category (`primitives/`, `landing/`, `app/`)
2. Write component with JSDoc and typed props interface
3. Add story file with `autodocs` tag
4. Export from category `index.ts` and root `index.ts`

## Build
- `npm run build` — Vite library mode → `dist/`
- `npm run storybook` — Dev server on :6006

## Peer deps
React, ReactDOM, TailwindCSS must be provided by consumer.
