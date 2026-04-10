# Typography

## Metadata
- **Name:** Typography
- **Category:** Atom
- **Status:** Stable
- **Source:** `src/components/Typography/Typography.tsx`

## Overview
### When to use
- Apply semantic typography styling to text content throughout the application
- Ensure consistent heading and body text hierarchy
- Render flexible text with controlled weight and color
- Override default HTML element rendering while maintaining token-based styling

### When NOT to use
- For styled containers (use layout components instead)
- When raw HTML text without styling is needed
- For form labels (use Form component's label system)

## Anatomy
- **Text Container:** Polymorphic element that renders as semantic HTML (h1, h2, p, etc.)
- **Typography Tokens:** Applied via utility classes from typography.css
- **Color Override:** Optional custom color applied as inline style
- **Weight Modifier:** Font weight adjustment applied via token

## Tokens Used

| Token | Controls |
|-------|----------|
| `--font-family` | Primary typeface stack for all text |
| `--font-weight-light` | Light weight variant (300) |
| `--font-weight-regular` | Regular weight (400) |
| `--font-weight-medium` | Medium weight (500) |
| `--font-weight-bold` | Bold weight (700) |
| `--font-weight-semibold` | Semi-bold weight (600) |
| `--text-display` | Display heading size and line height |
| `--text-heading-lg` | Large heading size and line height |
| `--text-heading-md` | Medium heading size and line height |
| `--text-heading-sm` | Small heading size and line height |
| `--text-body-lg` | Large body text size and line height |
| `--text-body` | Standard body text size and line height |
| `--text-body-sm` | Small body text size and line height |
| `--text-sm` | Extra small text size and line height |
| `--tracking-tight` | Tight letter spacing for headlines |
| `--tracking-wide` | Wide letter spacing for emphasis |
| `--leading-tight` | Tight line height for compact layouts |
| `--leading-normal` | Standard line height |
| `--leading-relaxed` | Relaxed line height for readability |
| `--leading-snug` | Slightly snug line height |

## Props / API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `level` | `'display' \| 'h1' \| 'h2' \| 'h3' \| 'body1' \| 'body2' \| 'small'` | `'body1'` | Typography level determining size and weight |
| `weight` | `'light' \| 'regular' \| 'medium' \| 'bold'` | depends on level | Font weight override |
| `color` | `string` (CSS color) | — | Optional custom color override |
| `as` | HTML element tag | auto | Override rendered HTML element (e.g., 'span', 'div') |
| `children` | `React.ReactNode` | required | Text content to render |
| `className` | `string` | — | Additional CSS classes for styling |

## States

| State | Appearance | Token Changes |
|-------|------------|----------------|
| Default | Standard text rendering | Base typography tokens applied |
| Disabled | Reduced opacity text | `--opacity-disabled` overlay |
| Muted | Secondary text color | Reduced contrast color token |

## Code Example

```tsx
import { Typography } from '@aero-ds/components';

export function TypographyDemo() {
  return (
    <>
      <Typography level="display" weight="bold">
        Page Title
      </Typography>
      
      <Typography level="h1" weight="bold">
        Main Heading
      </Typography>
      
      <Typography level="h2">
        Section Heading
      </Typography>
      
      <Typography level="body1" color="#666">
        Standard paragraph text with optional custom color override.
      </Typography>
      
      <Typography level="body2" weight="medium">
        Secondary body text with medium weight.
      </Typography>
      
      <Typography level="small" weight="regular">
        Small text for captions and notes.
      </Typography>
      
      <Typography level="h3" as="span" weight="bold">
        Span as heading
      </Typography>
    </>
  );
}
```

## Cross-References
- [Button](./button.md) — Uses Typography tokens for button labels
- [Color Palette](./color-palette.md) — Color system for text rendering
- [Elevation](./elevation.md) — Text in elevated components
