# Borders

## Overview
The border system establishes consistent border widths, styles, and colors across the Aero Design System. Borders define component edges, separate content areas, and provide visual hierarchy and focus states.

## Border Width Tokens

| Token | Value | Description |
|---|---|---|
| `--border-thin` | 1px | Subtle dividers, card borders, secondary UI elements |
| `--border-default` | 2px | Primary buttons, text inputs, focus outlines, interactive components |

## Border Colors

Use the color system tokens for border colors:

| Token | Use Case |
|---|---|
| `--color-border-default` | Standard borders, dividers, card edges |
| `--color-border-interactive` | Active states, hover states, interactive focus |
| `--color-border-danger` | Error states, validation failures, destructive actions |
| `--color-border-focus` | Focus indicators, keyboard navigation highlights |

## Border Style

Use solid borders for all standard UI:

- **Default style:** `solid` (preferred)
- **Exceptions:** Dashed or dotted borders may be used for special cases (e.g., drag-drop zones, placeholder states) only with design system team approval
- **Avoid:** Never mix border styles in a single component without clear purpose

## Common Border Patterns

### Card Border
```css
.card {
  border: var(--border-thin) solid var(--color-border-default);
}
```

### Button Border
```css
.button {
  border: var(--border-default) solid var(--color-border-interactive);
}

.button:focus {
  outline: var(--border-default) solid var(--color-border-focus);
  outline-offset: 2px;
}
```

### Input Border
```css
.input {
  border: var(--border-default) solid var(--color-border-default);
}

.input:focus {
  border-color: var(--color-border-interactive);
  outline: var(--border-default) solid var(--color-border-focus);
  outline-offset: 2px;
}

.input:invalid {
  border-color: var(--color-border-danger);
}
```

### Divider
```css
.divider {
  border-top: var(--border-thin) solid var(--color-border-default);
}
```

### Focus Outline
```css
.interactive:focus {
  outline: var(--border-default) solid var(--color-border-focus);
  outline-offset: 2px;
}
```

## Border Shorthand

Use CSS shorthand for concise border declarations:

```css
/* Syntax: border: [width] [style] [color] */
border: var(--border-default) solid var(--color-border-interactive);
```

Or use individual properties when necessary:

```css
border-width: var(--border-default);
border-style: solid;
border-color: var(--color-border-default);
```

## Responsive Borders

Borders generally remain consistent across breakpoints. However, adjust for visual balance if needed:

```css
.card {
  border: var(--border-thin) solid var(--color-border-default);
}

@media (min-width: 768px) {
  .card {
    /* Maintain same border at all sizes */
    border: var(--border-thin) solid var(--color-border-default);
  }
}
```

## Border Radius Integration

Combine borders with radius tokens from the [Radius](radius.md) foundation:

```css
.card {
  border: var(--border-thin) solid var(--color-border-default);
  border-radius: var(--radius-default);
}

.button {
  border: var(--border-default) solid var(--color-border-interactive);
  border-radius: var(--radius-button);
}
```

## Accessibility Considerations

- **Focus borders:** Always use `--border-default` with `--color-border-focus` for keyboard focus
- **Contrast:** Ensure border color contrasts with background at WCAG AA level (3:1 minimum)
- **Visibility:** Don't rely on borders alone to convey state (combine with color and text)
- **Outline offset:** Use 2px offset for focus outlines to prevent overlap with element borders

## Do's and Don'ts

### Do's
- Use border width tokens exclusively
- Apply `--border-thin` for subtle elements
- Use `--border-default` for interactive components
- Combine borders with proper border-radius
- Test border color contrast on all backgrounds
- Use solid borders consistently
- Provide visible focus outlines with proper offset

### Don'ts
- Don't hardcode pixel values for borders
- Don't mix multiple border styles in one component
- Don't use borders for color contrast alone (add text or icon)
- Don't create custom border widths without approval
- Don't forget focus outlines on interactive elements
- Don't remove focus styles without providing alternatives
- Don't use very thin borders that may be hard to see at small sizes

## Related
- [Color](color.md) – for border color tokens and contrast checking
- [Radius](radius.md) – for border-radius tokens
- [Accessibility](accessibility.md) – for focus indicators and contrast requirements
- [Elevation](elevation.md) – for alternative depth methods using shadows
