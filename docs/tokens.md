# Design Tokens

## Colors

```ts
import { colors } from "@open/ui-kit/tokens";

colors.background  // "#0B0B0C"
colors.foreground  // "#FFFFFF"
colors.muted       // "#9CA3AF"
colors.dim         // "#4B5563"
colors.accent      // "#6B7A90"
colors.border      // "rgba(255, 255, 255, 0.1)"
colors.status.live // { border, text }
colors.status.beta // { border, text }
colors.status.dev  // { border, text }
```

## Typography

```ts
import { typography } from "@open/ui-kit/tokens";

typography.fontFamily.sans  // ["Inter", "sans-serif"]
typography.fontFamily.mono  // ["JetBrains Mono", "monospace"]
typography.fontSize.sm      // "0.875rem"
typography.fontWeight.light // "300"
typography.tracking.label   // "0.2em"
```

## Spacing

```ts
import { spacing } from "@open/ui-kit/tokens";

spacing.containerMaxWidth // "800px"
spacing.pagePadding       // "1.5rem"
spacing.sectionPadding.y  // "6rem"
spacing.headerHeight      // "4rem"
```

## Animations

```ts
import { motionVariants, durations, easings } from "@open/ui-kit/tokens";

motionVariants.fadeInUp  // { initial, animate, transition }
motionVariants.fadeIn    // hero fade
motionVariants.scaleIn   // modal scale
motionVariants.slideUp   // banner slide
motionVariants.expand    // accordion
```
