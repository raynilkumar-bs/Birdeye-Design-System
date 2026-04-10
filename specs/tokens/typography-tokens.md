# Typography Tokens

## Overview
Typography tokens define font families, weights, sizes, line heights, and letter spacing used throughout the Aero Design System. These tokens ensure consistent typographic hierarchy, readability, and visual rhythm across all interfaces.

## Layer 1 — Primitives (--ds-*)

### Font Families
| Token | Value | Use Case | Fallback Stack |
|---|---|---|---|
| --ds-font-family-sans | 'Roboto' | Default body text, UI elements | -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif |
| --ds-font-family-ios | 'SF Pro' | iOS native appearance | 'San Francisco', system-ui, -apple-system, sans-serif |
| --ds-font-family-mono | 'SF Mono' | Code, monospace content | 'Fira Code', 'Courier New', monospace |

### Font Weights
| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-font-weight-light | 300 | Thin text, decorative | Use sparingly for hierarchy |
| --ds-font-weight-normal | 400 | Default body text | Standard weight for readability |
| --ds-font-weight-medium | 500 | Slightly bold text, labels | Subtle emphasis |
| --ds-font-weight-semibold | 600 | Subheadings, emphasis | Clear visual hierarchy |
| --ds-font-weight-bold | 700 | Primary headings | Strong emphasis |

### Font Sizes
| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-font-size-xs | 10px | Captions, timestamps | Smallest readable size |
| --ds-font-size-sm | 12px | Small text, labels, badges | Compact layouts |
| --ds-font-size-base | 14px | Standard body text | Default reading size |
| --ds-font-size-lg | 16px | Large body text, leads | Primary text size |
| --ds-font-size-xl | 18px | Subheadings | Minor heading |
| --ds-font-size-2xl | 20px | Secondary headings | Section heading |
| --ds-font-size-3xl | 24px | Primary headings | Page section heading |
| --ds-font-size-4xl | 28px | Large headings | Featured heading |
| --ds-font-size-display | 32px | Display text | Hero, splash screens |

### Line Heights
| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-line-height-tight | 1.2 | Headings, compact text | Minimal vertical space |
| --ds-line-height-snug | 1.4 | Subheadings, medium text | Moderate leading |
| --ds-line-height-normal | 1.5 | Body text, long-form | Standard readability |
| --ds-line-height-loose | 1.6 | Accessibility-focused text | Extra readability |

### Letter Spacing
| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-letter-spacing-tight | -0.02em | Headings, compact text | Negative tracking for visual tightness |
| --ds-letter-spacing-normal | 0 | Default spacing | No tracking adjustment |
| --ds-letter-spacing-wide | 0.04em | Uppercase text, labels | Expanded tracking for elegance |

## Layer 2 — Semantic Aliases

### Font Family Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --font-family | --ds-font-family-sans | -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif | All default typography |
| --font-family-mono | --ds-font-family-mono | 'Fira Code', 'Courier New', monospace | Code blocks, monospace content |

### Font Weight Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --font-weight-light | --ds-font-weight-light | 300 | Decorative, thin text |
| --font-weight-normal | --ds-font-weight-normal | 400 | Body text (default) |
| --font-weight-medium | --ds-font-weight-medium | 500 | Emphasis, labels |
| --font-weight-semibold | --ds-font-weight-semibold | 600 | Subheadings |
| --font-weight-bold | --ds-font-weight-bold | 700 | Primary headings |

### Font Size Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --text-xs | --ds-font-size-xs | 10px | Smallest: captions, timestamps |
| --text-sm | --ds-font-size-sm | 12px | Small: labels, badges |
| --text-base | --ds-font-size-base | 14px | Default: body text |
| --text-lg | --ds-font-size-lg | 16px | Large: primary text |
| --text-xl | --ds-font-size-xl | 18px | Extra-large: subheadings |
| --text-2xl | --ds-font-size-2xl | 20px | 2X: secondary headings |
| --text-3xl | --ds-font-size-3xl | 24px | 3X: primary headings |
| --text-4xl | --ds-font-size-4xl | 28px | 4X: large headings |
| --text-display | --ds-font-size-display | 32px | Display: hero text |

### Line Height Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --leading-tight | --ds-line-height-tight | 1.2 | Headings only |
| --leading-snug | --ds-line-height-snug | 1.4 | Subheadings, compact content |
| --leading-normal | --ds-line-height-normal | 1.5 | Body text (default) |
| --leading-loose | --ds-line-height-loose | 1.6 | Accessibility, long-form |

### Letter Spacing Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --tracking-tight | --ds-letter-spacing-tight | -0.02em | Headings, compact text |
| --tracking-normal | --ds-letter-spacing-normal | 0 | Default (no adjustment) |
| --tracking-wide | --ds-letter-spacing-wide | 0.04em | Uppercase, labels, elegance |

## Usage Examples

### Heading Styles
```css
/* H1 - Display heading */
h1 {
  font-family: var(--font-family, -apple-system, sans-serif);
  font-size: var(--text-display, 32px);
  font-weight: var(--font-weight-bold, 700);
  line-height: var(--leading-tight, 1.2);
  letter-spacing: var(--tracking-tight, -0.02em);
}

/* H2 - Primary heading */
h2 {
  font-family: var(--font-family, -apple-system, sans-serif);
  font-size: var(--text-3xl, 24px);
  font-weight: var(--font-weight-bold, 700);
  line-height: var(--leading-tight, 1.2);
  letter-spacing: var(--tracking-tight, -0.02em);
}

/* H3 - Secondary heading */
h3 {
  font-family: var(--font-family, -apple-system, sans-serif);
  font-size: var(--text-2xl, 20px);
  font-weight: var(--font-weight-semibold, 600);
  line-height: var(--leading-snug, 1.4);
  letter-spacing: var(--tracking-normal, 0);
}

/* H4 - Subheading */
h4 {
  font-family: var(--font-family, -apple-system, sans-serif);
  font-size: var(--text-xl, 18px);
  font-weight: var(--font-weight-semibold, 600);
  line-height: var(--leading-snug, 1.4);
  letter-spacing: var(--tracking-normal, 0);
}
```

### Body Text Styles
```css
/* Standard body paragraph */
body,
p {
  font-family: var(--font-family, -apple-system, sans-serif);
  font-size: var(--text-base, 14px);
  font-weight: var(--font-weight-normal, 400);
  line-height: var(--leading-normal, 1.5);
  letter-spacing: var(--tracking-normal, 0);
}

/* Large body text */
.lead {
  font-size: var(--text-lg, 16px);
  line-height: var(--leading-normal, 1.5);
  font-weight: var(--font-weight-normal, 400);
}

/* Small text, captions */
.caption,
small {
  font-size: var(--text-sm, 12px);
  line-height: var(--leading-snug, 1.4);
  color: var(--color-text-secondary);
}

/* Extra small: timestamps, metadata */
.xs-text {
  font-size: var(--text-xs, 10px);
  line-height: var(--leading-tight, 1.2);
}
```

### Code Styles
```css
/* Code blocks */
code,
pre {
  font-family: var(--font-family-mono, 'Fira Code', monospace);
  font-size: var(--text-sm, 12px);
  font-weight: var(--font-weight-normal, 400);
  line-height: var(--leading-normal, 1.5);
  letter-spacing: var(--tracking-normal, 0);
}

/* Inline code */
code {
  font-size: var(--text-base, 14px);
}
```

### Label and UI Text
```css
/* Form labels */
label {
  font-size: var(--text-sm, 12px);
  font-weight: var(--font-weight-medium, 500);
  line-height: var(--leading-snug, 1.4);
  letter-spacing: var(--tracking-normal, 0);
}

/* Button text */
.button {
  font-family: var(--font-family, -apple-system, sans-serif);
  font-size: var(--text-base, 14px);
  font-weight: var(--font-weight-semibold, 600);
  line-height: var(--leading-snug, 1.4);
  letter-spacing: var(--tracking-normal, 0);
}

/* Badge or tag */
.badge {
  font-size: var(--text-xs, 10px);
  font-weight: var(--font-weight-semibold, 600);
  line-height: var(--leading-tight, 1.2);
  letter-spacing: var(--tracking-wide, 0.04em);
  text-transform: uppercase;
}
```

## Migration Guide

Replace hardcoded typography values with tokens:

| Old Code | New Token | When to Use |
|---|---|---|
| `font-size: 32px;` | `font-size: var(--text-display);` | Hero/display text |
| `font-size: 28px;` | `font-size: var(--text-4xl);` | Large headings |
| `font-size: 24px;` | `font-size: var(--text-3xl);` | Primary headings |
| `font-size: 20px;` | `font-size: var(--text-2xl);` | Secondary headings |
| `font-size: 18px;` | `font-size: var(--text-xl);` | Subheadings |
| `font-size: 16px;` | `font-size: var(--text-lg);` | Large body text |
| `font-size: 14px;` | `font-size: var(--text-base);` | Default body text |
| `font-size: 12px;` | `font-size: var(--text-sm);` | Small text, labels |
| `font-size: 10px;` | `font-size: var(--text-xs);` | Captions, timestamps |
| `font-weight: 300;` | `font-weight: var(--font-weight-light);` | Thin/decorative |
| `font-weight: 400;` | `font-weight: var(--font-weight-normal);` | Body text (default) |
| `font-weight: 500;` | `font-weight: var(--font-weight-medium);` | Labels, emphasis |
| `font-weight: 600;` | `font-weight: var(--font-weight-semibold);` | Subheadings |
| `font-weight: 700;` | `font-weight: var(--font-weight-bold);` | Primary headings |
| `line-height: 1.2;` | `line-height: var(--leading-tight);` | Headings |
| `line-height: 1.4;` | `line-height: var(--leading-snug);` | Subheadings |
| `line-height: 1.5;` | `line-height: var(--leading-normal);` | Body text |
| `line-height: 1.6;` | `line-height: var(--leading-loose);` | Accessibility |
| `letter-spacing: -0.02em;` | `letter-spacing: var(--tracking-tight);` | Headings |
| `letter-spacing: 0;` | `letter-spacing: var(--tracking-normal);` | Default |
| `letter-spacing: 0.04em;` | `letter-spacing: var(--tracking-wide);` | Uppercase labels |
| `font-family: Roboto;` | `font-family: var(--font-family);` | All text |
| `font-family: monospace;` | `font-family: var(--font-family-mono);` | Code |

### Migration Steps

1. **Audit existing typography:** Find all `font-size`, `font-weight`, `line-height`, and `letter-spacing` declarations
2. **Map to scale:** Match values to the closest token (prefer exact matches for consistency)
3. **Update rules:** Replace with semantic token variables with fallbacks
4. **Test rendering:** Verify font rendering across browsers and devices
5. **Check contrast:** Ensure all text meets WCAG contrast requirements
6. **Responsive adjustments:** Consider size/weight changes at different breakpoints
7. **Document exceptions:** Note any non-token typography and justify

### Typography Hierarchy Best Practices

- **Headings:** Use `--leading-tight` (1.2) for visual compactness
- **Body text:** Use `--leading-normal` (1.5) for optimal readability
- **Accessibility:** Use `--leading-loose` (1.6) for extended reading sections
- **Emphasis:** Use `--font-weight-semibold` or `--font-weight-bold` sparingly
- **Line length:** Keep body text line length between 45-75 characters for readability
- **Contrast:** Ensure text color has minimum 4.5:1 contrast ratio for normal text, 3:1 for large text
