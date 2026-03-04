# Themes

## Using ThemeProvider

Wrap your app with `ThemeProvider` to inject CSS variables:

```tsx
import { ThemeProvider } from "@open/ui-kit/themes";

function App() {
  return (
    <ThemeProvider>
      {/* Components use CSS variables automatically */}
    </ThemeProvider>
  );
}
```

## Built-in Themes

### dark-terminal (default)
The default OPEN/ theme. Dark background, white foreground, mono accents.

```ts
import { darkTerminal } from "@open/ui-kit/themes";
// { name: "dark-terminal", cssVars: { "--ui-background": "#0B0B0C", ... } }
```

## Creating Custom Themes

```ts
import type { Theme } from "@open/ui-kit/themes";

const myTheme: Theme = {
  name: "my-theme",
  cssVars: {
    "--ui-background": "#1a1a2e",
    "--ui-foreground": "#eaeaea",
    "--ui-muted": "#a0a0a0",
    "--ui-dim": "#666666",
    "--ui-accent": "#e94560",
    "--ui-border": "rgba(255, 255, 255, 0.08)",
  },
};

<ThemeProvider theme={myTheme}>
  <App />
</ThemeProvider>
```

## useTheme Hook

Access the current theme in any component:

```tsx
import { useTheme } from "@open/ui-kit/themes";

function MyComponent() {
  const theme = useTheme();
  console.log(theme.name); // "dark-terminal"
}
```

## CSS Variables Reference

| Variable | Default | Usage |
|----------|---------|-------|
| `--ui-background` | `#0B0B0C` | Page/card backgrounds |
| `--ui-foreground` | `#FFFFFF` | Primary text |
| `--ui-muted` | `#9CA3AF` | Secondary text |
| `--ui-dim` | `#4B5563` | Tertiary text, placeholders |
| `--ui-accent` | `#6B7A90` | Labels, highlights |
| `--ui-border` | `rgba(255,255,255,0.1)` | Borders, dividers |
