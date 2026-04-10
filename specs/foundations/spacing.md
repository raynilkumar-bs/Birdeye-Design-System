# Spacing

## Overview

The Aero spacing system uses an 8-point grid with half-step increments. This creates a flexible, predictable scale that maintains visual rhythm and consistency across all components and layouts. The system supports both single-value (uniform padding/margin) and multi-value (directional) applications.

## Spacing Scale

All spacing values are defined as CSS custom properties using the `--space-N` naming convention:

| Token | Value (px) | Use Case |
|-------|-----------|----------|
| `--space-0` | 0 | Remove spacing, no gap |
| `--space-2` | 8 | Extra tight gaps (rare) |
| `--space-4` | 16 | Tight gaps, icon spacing |
| `--space-6` | 24 | Compact spacing, list item gaps |
| `--space-8` | 32 | Standard padding, default spacing |
| `--space-10` | 40 | Comfortable spacing, section gaps |
| `--space-12` | 48 | Large section spacing |
| `--space-14` | 56 | Extra-large spacing, major sections |
| `--space-16` | 64 | Maximum spacing, top-level sections |
| `--space-20` | 80 | Page-level spacing |
| `--space-24` | 96 | Large container spacing |
| `--space-28` | 112 | Extra-large container spacing |
| `--space-32` | 128 | Maximum container spacing |
| `--space-40` | 160 | Full-width spacing (rarely used) |
| `--space-48` | 192 | Extra-large full-width spacing |
| `--space-56` | 224 | Extreme spacing (very rare) |
| `--space-64` | 256 | Maximum spacing scale |

## Spacing Value Selection

Choose spacing based on the context and visual relationship:

### Tight Spacing (space-2 to space-4)
- Icon-to-text spacing
- Badge element spacing
- Inline element gaps
- Compact lists

### Standard Spacing (space-6 to space-8)
- Component internal padding
- List item gaps
- Standard button padding
- Card content padding

### Comfortable Spacing (space-10 to space-12)
- Section separators
- Form field gaps
- Module/card gaps
- Vertical spacing in lists

### Large Spacing (space-14 to space-16)
- Section-level spacing
- Page margins
- Major layout gaps
- Container padding

### Extra-Large Spacing (space-20+)
- Full-page padding
- Top-level layout spacing
- Modal/dialog padding
- Page section breaks

## Common Spacing Patterns

### Component Padding

| Component | Horizontal | Vertical |
|-----------|------------|----------|
| Button (sm) | space-4 | space-2 |
| Button (md) | space-6 | space-4 |
| Button (lg) | space-8 | space-6 |
| Card | space-8 | space-8 |
| Input field | space-4 | space-4 |
| Badge | space-2 | space-2 |

### Spacing Gaps

| Element | Gap |
|---------|-----|
| Icon + Text | space-2 |
| List items (tight) | space-4 |
| List items (normal) | space-6 |
| Form fields | space-6 |
| Card stack (vertical) | space-8 |
| Section divider | space-10 |

### Layout Padding

| Context | Padding |
|---------|---------|
| Page margin (mobile) | space-4 |
| Page margin (tablet) | space-8 |
| Page margin (desktop) | space-12 |
| Container padding | space-8 to space-12 |
| Modal padding | space-8 to space-10 |

## Usage Guidelines

### Do's

- Always use `--space-N` tokens for all spacing values
- Use consistent spacing patterns within component families
- Apply spacing symmetrically by default (equal padding on all sides)
- Use directional spacing (margin-top, padding-left, etc.) for asymmetric layouts
- Test spacing on multiple screen sizes to ensure visual rhythm
- Document spacing decisions in component specifications
- Use spacing to create visual hierarchy and group related elements

### Don'ts

- Never use raw pixel values (16px, 8px, etc.) in components
- Don't mix spacing scales (space-3, space-5, space-7) outside the defined scale
- Don't use negative spacing (negative margins) for layout alignment
- Don't exceed space-16 for standard component padding
- Don't reduce spacing below space-4 for touch targets (must maintain 44x44px minimum)
- Don't apply inconsistent spacing within the same component family
- Don't use spacing alone to create visual emphasis (pair with color or typography)

## Responsive Spacing

Adjust spacing values at breakpoints to maintain visual rhythm across devices:

| Breakpoint | Padding | Gap | Section |
|-----------|---------|-----|---------|
| Mobile (< 640px) | space-4 | space-4 to space-6 | space-6 to space-8 |
| Tablet (640px - 1024px) | space-6 to space-8 | space-6 to space-8 | space-8 to space-12 |
| Desktop (> 1024px) | space-8 to space-12 | space-8 to space-12 | space-12 to space-16 |

## Implementation Examples

### CSS

```css
/* Single value */
padding: var(--space-8);
margin: var(--space-12);

/* Directional values */
padding-left: var(--space-4);
margin-bottom: var(--space-6);

/* Shorthand with multiple tokens */
padding: var(--space-4) var(--space-8);
margin: var(--space-6) 0;
```

### Flexbox/Grid Gaps

```css
/* Flex gap */
gap: var(--space-6);

/* Grid row and column gap */
row-gap: var(--space-8);
column-gap: var(--space-4);
```

### Responsive Spacing

```css
/* Mobile first */
padding: var(--space-4);

/* Tablet and above */
@media (min-width: 640px) {
  padding: var(--space-8);
}

/* Desktop and above */
@media (min-width: 1024px) {
  padding: var(--space-12);
}
```

## Related

- [Color](./color.md) - Color tokens for visual separation
- [Typography](./typography.md) - Line height and text spacing
- [Radius](./radius.md) - Border radius for spacing context
- [Motion](./motion.md) - Transitions for spacing state changes
