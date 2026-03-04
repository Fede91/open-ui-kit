# Components Reference

## Primitives

### Button
Terminal-style button with bracket decoration `[label]`.

```tsx
import { Button } from "@open/ui-kit/primitives";

<Button variant="primary">DEPLOY</Button>
<Button variant="secondary" href="/docs">DOCS</Button>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"primary" \| "secondary"` | `"primary"` | Color scheme |
| href | `string` | — | Renders as `<a>` |
| target | `string` | — | Link target |

### Section
Scroll-triggered fade-in container with max-width.

```tsx
import { Section } from "@open/ui-kit/primitives";

<Section id="about" delay={0.2}>
  <h2>Content</h2>
</Section>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| id | `string` | — | Section anchor |
| delay | `number` | `0` | Animation delay (seconds) |

### Modal
Overlay modal with animated entry.

```tsx
import { Modal } from "@open/ui-kit/primitives";

<Modal title="Terms" onClose={() => setOpen(false)}>
  <p>Modal content here</p>
</Modal>
```

### Badge
Status indicator badge.

```tsx
import { Badge } from "@open/ui-kit/primitives";

<Badge status="live" />
<Badge status="beta" label="PREVIEW" />
```

| Status | Color |
|--------|-------|
| `live` | Green (emerald) |
| `beta` | Amber |
| `dev` | Gray |

## Landing

### Header
Fixed header with blur-on-scroll.

```tsx
import { Header } from "@open/ui-kit/landing";

<Header
  logo="ACME/"
  nav={[
    { label: "DOCS", href: "#docs" },
    { label: "PRICING", href: "#pricing" },
  ]}
/>
```

### Hero
Full-height hero section.

```tsx
import { Hero } from "@open/ui-kit/landing";

<Hero
  tagline="YOUR PRODUCT"
  title={<>Line one.<br />Line two.</>}
  description={<p className="text-muted">Subtitle text.</p>}
  actions={<Button href="#start">GET STARTED</Button>}
/>
```

### Footer
Minimal footer with links.

```tsx
import { Footer } from "@open/ui-kit/landing";

<Footer
  logo="ACME/"
  links={[
    { label: "TERMS", onClick: () => showTerms() },
    { label: "CONTACT", href: "mailto:hi@example.com" },
  ]}
/>
```

### PricingCard
Single pricing plan card.

```tsx
import { PricingCard } from "@open/ui-kit/landing";

<PricingCard
  title="Pro"
  price="$29"
  priceSuffix="/ mo"
  features={[{ label: "Unlimited projects" }, { label: "Priority support" }]}
  action={<Button>START</Button>}
/>
```

### FAQ
Accordion with animated expand/collapse.

```tsx
import { FAQ } from "@open/ui-kit/landing";

<FAQ items={[
  { question: "Is it free?", answer: "Yes, the self-hosted version is free." },
]} />
```

### CookieBanner
Consent banner with localStorage persistence.

```tsx
import { CookieBanner } from "@open/ui-kit/landing";

<CookieBanner
  storageKey="my_consent"
  onAccept={() => initAnalytics()}
/>
```
