# Typography

## Overview

The Aero typography system defines a complete type scale with font families, weights, sizes, line heights, and letter spacing. The system uses platform-specific font families (Roboto for web/Android, SF Pro for iOS) and semantic tokens for consistent application. All typography must follow predefined scales to maintain visual hierarchy and readability.

## Font Families

### Web & Android

**Font Family**: Roboto

| Weight | CSS Value | Use Case |
|--------|-----------|----------|
| Light | 300 | Reduced emphasis text |
| Regular | 400 | Default body text |
| Medium | 500 | Highlighted text, labels |
| Semibold | 600 | Section headings |
| Bold | 700 | Primary headings |

### iOS

**Font Family**: SF Pro

| Weight | CSS Value | Use Case |
|--------|-----------|----------|
| Light | 300 | Reduced emphasis text |
| Regular | 400 | Default body text |
| Medium | 500 | Highlighted text, labels |
| Semibold | 600 | Section headings |
| Bold | 700 | Primary headings |

### Code Contexts

**Web**: SF Mono or Fira Code (monospace, size: 12px)  
**Mobile**: Platform default monospace (SF Mono on iOS, Roboto Mono on Android)

## Type Scale

The Aero type scale is based on a modular hierarchy with consistent sizing and proportions:

| Scale | Token | Size | Weight | Line Height | Usage |
|-------|-------|------|--------|------------|-------|
| Display | `--text-display` | 32px | Bold (700) | 1.2 (38px) | Page titles, hero sections |
| H1 | `--text-h1` | 24px | Bold (700) | 1.4 (34px) | Major section headings |
| H2 | `--text-h2` | 20px | Semibold (600) | 1.4 (28px) | Section headings |
| H3 | `--text-h3` | 18px | Semibold (600) | 1.4 (25px) | Subsection headings |
| Body1 | `--text-body` | 16px | Regular (400) | 1.5 (24px) | Primary body text |
| Body2 | `--text-body-sm` | 14px | Regular (400) | 1.5 (21px) | Secondary body text |
| Small | `--text-small` | 12px | Regular (400) | 1.4 (17px) | Captions, labels, helper text |

## Font Weight Tokens

Use semantic weight tokens for consistency across platforms:

| Token | CSS Value | Use Case |
|-------|-----------|----------|
| `--font-weight-light` | 300 | De-emphasized content |
| `--font-weight-regular` | 400 | Standard text, body content |
| `--font-weight-medium` | 500 | Labels, highlighted text |
| `--font-weight-semibold` | 600 | Subheadings, strong emphasis |
| `--font-weight-bold` | 700 | Main headings, primary emphasis |

## Line Height Tokens

Control vertical rhythm and readability with semantic line height tokens:

| Token | Ratio | Use Case |
|-------|-------|----------|
| `--line-height-tight` | 1.2 | Headings, display text |
| `--line-height-snug` | 1.4 | Subheadings, intermediate text |
| `--line-height-normal` | 1.5 | Body text, long-form content |

## Letter Spacing Tokens

Fine-tune text tracking for optical adjustment:

| Token | Value | Use Case |
|-------|-------|----------|
| `--letter-spacing-tight` | -0.02em | Headings, compressed text |
| `--letter-spacing-normal` | 0 | Standard text |
| `--letter-spacing-wide` | 0.04em | All-caps labels, emphasis |

## Semantic Text Tokens

Use semantic tokens to ensure consistent typography across components:

### Heading Tokens

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|------------|-------|
| `--text-display` | 32px | Bold | Tight | Page titles |
| `--text-h1` | 24px | Bold | Snug | Main headings |
| `--text-h2` | 20px | Semibold | Snug | Section headings |
| `--text-h3` | 18px | Semibold | Snug | Subsection headings |

### Body Text Tokens

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|------------|-------|
| `--text-body` | 16px | Regular | Normal | Primary body text |
| `--text-body-sm` | 14px | Regular | Normal | Secondary body text |
| `--text-body-emphasis` | 16px | Medium | Normal | Emphasized body text |

### Small Text Tokens

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|------------|-------|
| `--text-small` | 12px | Regular | Snug | Captions, helper text |
| `--text-small-emphasis` | 12px | Medium | Snug | Emphasized captions |
| `--text-label` | 14px | Medium | Snug | Form labels, badges |

### Specialized Tokens

| Token | Size | Weight | Font Family | Usage |
|-------|------|--------|------------|-------|
| `--text-code` | 12px | Regular | SF Mono/Fira Code | Inline code, code blocks |
| `--text-mono` | 14px | Regular | Monospace | Technical content |

## Usage Guidelines

### Do's

- Always use semantic text tokens (`--text-body`, `--text-h1`, etc.) in components
- Maintain consistent font families per platform (Roboto for web/Android, SF Pro for iOS)
- Apply font weights semantically (bold for emphasis, regular for body text)
- Ensure minimum line height of 1.4 for readability
- Test typography at all supported screen sizes
- Use letter-spacing-wide for all-caps text to improve legibility
- Pair heading and body text tokens for visual hierarchy

### Don'ts

- Never hardcode font sizes (12px, 16px, etc.) in components
- Don't mix font families within a single component
- Don't apply font weights below 300 or above 700
- Don't set line height below 1.2 for any text
- Don't use lowercase for critical UI labels (use sentence case or title case)
- Don't apply custom font families outside the approved palette
- Don't exceed 3 distinct font sizes in a single section
- Don't use color alone to indicate emphasis (pair with weight or size)

## Responsive Typography

Adjust typography scales at breakpoints to optimize for screen size:

| Breakpoint | Display | H1 | H2 | Body |
|-----------|---------|----|----|------|
| Mobile | 28px | 20px | 18px | 14px |
| Tablet | 32px | 24px | 20px | 16px |
| Desktop | 32px | 24px | 20px | 16px |

## Implementation Examples

### CSS

```css
/* Using semantic text tokens */
font-size: var(--text-body);
font-weight: var(--font-weight-regular);
line-height: var(--line-height-normal);
letter-spacing: var(--letter-spacing-normal);

/* Heading with full stack */
font-size: var(--text-h2);
font-weight: var(--font-weight-semibold);
line-height: var(--line-height-snug);
```

### CSS Shorthand

```css
/* Font shorthand (weight, size, line-height, family) */
font: var(--font-weight-regular) 16px / 1.5 Roboto, sans-serif;

/* Using tokens */
font: var(--font-weight-regular) var(--text-body) / var(--line-height-normal) var(--font-family-body);
```

### Responsive Typography

```css
/* Mobile first */
font-size: 14px;
font-weight: 400;

/* Tablet and above */
@media (min-width: 640px) {
  font-size: 16px;
}

/* Desktop and above */
@media (min-width: 1024px) {
  font-size: 16px;
}
```

## Accessibility Considerations

- All body text must meet 4.5:1 contrast ratio against background colors (WCAG AA)
- Heading sizes must be semantically ordered (H1 > H2 > H3, never skip levels)
- Minimum font size for body text is 12px (14px recommended for better readability)
- Maximum line length is 80 characters for optimal readability (desktop: 600-900px width)
- Line height must be at least 1.4 for body text to support users with dyslexia
- Use `font-variant-numeric: tabular-nums` for data tables

## Related

- [Color](./color.md) - Text and background color tokens
- [Spacing](./spacing.md) - Line height and letter spacing relationships
- [Motion](./motion.md) - Text animation and transition tokens
