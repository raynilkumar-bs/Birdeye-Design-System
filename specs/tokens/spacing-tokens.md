# Spacing Tokens

## Overview
Spacing tokens define the standardized distance values used throughout the Aero Design System. They establish consistent gutters, padding, margins, and gaps between elements, ensuring visual harmony and proper whitespace management across all components.

## Layer 1 — Primitives (--ds-*)

| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-space-0 | 0px | No space | Remove default margins/padding |
| --ds-space-1 | 2px | Micro spacing | Hairline gaps, icon-text spacing |
| --ds-space-2 | 4px | Extra-tight spacing | Dense component layouts |
| --ds-space-3 | 6px | Tight spacing | Button padding, small gaps |
| --ds-space-4 | 8px | Small spacing | Component padding, tight gutters |
| --ds-space-5 | 10px | Small-medium spacing | Icon spacing, label margins |
| --ds-space-6 | 12px | Medium spacing | Moderate gutters |
| --ds-space-7 | 14px | Medium spacing | Subtle section dividers |
| --ds-space-8 | 16px | Standard spacing | Default padding, standard margins |
| --ds-space-9 | 20px | Comfortable spacing | Section gaps, list spacing |
| --ds-space-10 | 24px | Generous spacing | Card padding, section breaks |
| --ds-space-11 | 28px | Extra spacing | Large component spacing |
| --ds-space-12 | 32px | Large spacing | Major layout spacing |
| --ds-space-13 | 40px | Very large spacing | Page sections |
| --ds-space-14 | 48px | Extra-large spacing | Major page sections |
| --ds-space-15 | 56px | Hero spacing | Large feature gaps |
| --ds-space-16 | 64px | Extra-large spacing | Main page divisions |
| --ds-space-17 | 80px | Maximum spacing | Screen-height spacing |

## Layer 2 — Semantic Aliases

| Token | References | Fallback | When to Use |
|---|---|---|---|
| --space-0 | --ds-space-0 | 0px | Remove all spacing |
| --space-1 | --ds-space-1 | 2px | Micro gaps |
| --space-2 | --ds-space-2 | 4px | Extra-tight spacing |
| --space-3 | --ds-space-3 | 6px | Tight spacing |
| --space-4 | --ds-space-4 | 8px | Small spacing |
| --space-5 | --ds-space-5 | 10px | Small-medium spacing |
| --space-6 | --ds-space-6 | 12px | Medium spacing |
| --space-7 | --ds-space-7 | 14px | Medium spacing |
| --space-8 | --ds-space-8 | 16px | Standard spacing (default) |
| --space-9 | --ds-space-9 | 20px | Comfortable spacing |
| --space-10 | --ds-space-10 | 24px | Generous spacing |
| --space-11 | --ds-space-11 | 28px | Extra spacing |
| --space-12 | --ds-space-12 | 32px | Large spacing |
| --space-13 | --ds-space-13 | 40px | Very large spacing |
| --space-14 | --ds-space-14 | 48px | Extra-large spacing |
| --space-15 | --ds-space-15 | 56px | Hero spacing |
| --space-16 | --ds-space-16 | 64px | Extra-large spacing |

## Usage Examples

### Component Padding
```css
/* Button padding */
.button {
  padding: var(--space-3, 6px) var(--space-4, 8px);
}

/* Card padding */
.card {
  padding: var(--space-10, 24px);
}

/* Dense list item */
.list-item {
  padding: var(--space-4, 8px) var(--space-8, 16px);
}

/* Modal/dialog padding */
.modal {
  padding: var(--space-12, 32px);
}
```

### Margins and Spacing
```css
/* Section spacing */
.section {
  margin-bottom: var(--space-13, 40px);
}

/* List gap */
.list {
  display: flex;
  flex-direction: column;
  gap: var(--space-8, 16px);
}

/* Grid spacing */
.grid {
  display: grid;
  gap: var(--space-10, 24px);
}

/* Heading margin */
h1 {
  margin-bottom: var(--space-9, 20px);
}
```

### Icon and Text Spacing
```css
/* Icon with text */
.icon-text {
  display: flex;
  gap: var(--space-2, 4px);
  align-items: center;
}

/* Button with icon */
.button-with-icon {
  display: inline-flex;
  gap: var(--space-3, 6px);
  align-items: center;
}
```

### Responsive Spacing
```css
/* Default spacing */
.hero {
  padding: var(--space-13, 40px) var(--space-8, 16px);
  margin-bottom: var(--space-14, 48px);
}

/* Mobile adjustments */
@media (max-width: 768px) {
  .hero {
    padding: var(--space-10, 24px) var(--space-4, 8px);
    margin-bottom: var(--space-12, 32px);
  }
}
```

### Flex and Grid Layouts
```css
/* Flex container with spacing */
.flex-container {
  display: flex;
  gap: var(--space-8, 16px);
  padding: var(--space-10, 24px);
}

/* Grid with spacing */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-10, 24px);
  padding: var(--space-12, 32px);
}
```

## Migration Guide

Replace hardcoded pixel values with spacing tokens:

| Old Code | New Token | Explanation |
|---|---|---|
| `padding: 2px;` | `padding: var(--space-1);` | Micro spacing |
| `padding: 4px;` | `padding: var(--space-2);` | Extra-tight spacing |
| `padding: 6px;` | `padding: var(--space-3);` | Tight spacing |
| `padding: 8px;` | `padding: var(--space-4);` | Small spacing |
| `padding: 10px;` | `padding: var(--space-5);` | Small-medium spacing |
| `padding: 12px;` | `padding: var(--space-6);` | Medium spacing |
| `padding: 14px;` | `padding: var(--space-7);` | Medium spacing |
| `padding: 16px;` | `padding: var(--space-8);` | Standard spacing |
| `padding: 20px;` | `padding: var(--space-9);` | Comfortable spacing |
| `padding: 24px;` | `padding: var(--space-10);` | Generous spacing |
| `padding: 32px;` | `padding: var(--space-12);` | Large spacing |
| `margin: 8px;` | `margin: var(--space-4);` | Small margin |
| `margin: 16px;` | `margin: var(--space-8);` | Standard margin |
| `margin: 24px;` | `margin: var(--space-10);` | Generous margin |
| `gap: 16px;` | `gap: var(--space-8);` | Standard gap |
| `gap: 24px;` | `gap: var(--space-10);` | Generous gap |

### Migration Steps

1. **Identify hardcoded values:** Search for `padding`, `margin`, `gap`, and spacing-related properties
2. **Map to scale:** Match pixel values to the closest spacing token (prefer exact matches)
3. **Update CSS:** Replace with `var(--space-N)` references with appropriate fallbacks
4. **Test responsive:** Verify spacing adapts correctly at different breakpoints
5. **Validate rhythm:** Ensure whitespace follows the 2px base scale consistently
6. **Document exceptions:** Note any non-token spacing values and justify them

### Spacing Scale Justification

The spacing scale uses a 2px base unit with strategic jumps for practical use:
- **0-8px:** Fine control for tight layouts (icons, badges, dense UIs)
- **8-32px:** Core spacing range for components and sections
- **32px+:** Large-scale layout spacing for major page divisions
- **Powers of 2:** Maintains harmonic relationships (2, 4, 8, 16, 32, 64)
- **Natural breaks:** 20px, 28px add flexibility for typography-based spacing
