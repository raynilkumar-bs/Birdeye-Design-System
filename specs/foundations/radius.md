# Radius

## Overview

The Aero border radius system defines a consistent scale for rounded corners across all components. The scale provides semantic tokens for different contexts—from sharp corners to fully rounded elements. Consistent radius usage creates visual coherence and signals component type and affordance.

## Border Radius Scale

All radius values are defined as CSS custom properties using the `--radius-N` naming convention:

| Token | Value (px) | Description | Use Case |
|-------|-----------|-------------|----------|
| `--radius-none` | 0 | Sharp corners, no rounding | Rare; used for square elements when rounding conflicts with design |
| `--radius-sm` | 4 | Small radius | Small components, badges, small icons |
| `--radius-md` | 6 | Medium-small radius | Small buttons, tight spacing contexts |
| `--radius-default` | 8 | Default radius | Standard buttons, cards, inputs, most UI elements |
| `--radius-lg` | 10 | Large radius | Large buttons, prominent cards |
| `--radius-xl` | 12 | Extra-large radius | Elevation cards, modals, dialogs |
| `--radius-full` | 9999px | Fully rounded | Pills, avatars, circular buttons |

## Component Radius Assignment

Assign radius values based on component size and hierarchy:

### Small Components

| Component | Radius | Context |
|-----------|--------|---------|
| Badge | `--radius-sm` | Inline labels, status indicators |
| Tag | `--radius-sm` | Categorization, filtering |
| Chip | `--radius-sm` | Interactive tags, removable items |
| Small icon button | `--radius-sm` | Compact toolbar buttons |
| Checkbox/Radio | `--radius-sm` | Form controls (or none for native appearance) |

### Standard Components

| Component | Radius | Context |
|-----------|--------|---------|
| Button (sm) | `--radius-md` | Compact action buttons |
| Button (md) | `--radius-default` | Standard action buttons |
| Input field | `--radius-default` | Text input, select boxes |
| Card | `--radius-default` | Content cards, panels |
| Dropdown | `--radius-default` | Menu surfaces, popovers |
| Tooltip | `--radius-default` | Hint text, contextual help |

### Large Components

| Component | Radius | Context |
|-----------|--------|---------|
| Button (lg) | `--radius-lg` | Primary large action buttons |
| Elevation card | `--radius-xl` | Prominent cards with shadow |
| Modal/Dialog | `--radius-xl` | Overlay content, full-screen dialogs |
| Sheet | `--radius-xl` | Bottom sheets, side panels |
| Snackbar | `--radius-lg` | Toast notifications |

### Special Cases

| Component | Radius | Context |
|-----------|--------|---------|
| Avatar | `--radius-full` | User profile images |
| Pill button | `--radius-full` | Toggle buttons, filter chips |
| Circular icon | `--radius-full` | Round icon containers |
| Progress indicator | `--radius-full` | Circular progress, spinners |

## Usage Guidelines

### Do's

- Always use `--radius-N` tokens for all border-radius values
- Apply consistent radius values within component families
- Use `--radius-default` as the default for most UI elements
- Use `--radius-sm` for compact, nested, or tertiary components
- Use `--radius-xl` for prominent, elevated, or modal-like surfaces
- Use `--radius-full` only for circular or pill-shaped elements
- Test radius appearance at multiple scale sizes
- Document radius choices in component specifications

### Don'ts

- Never use raw pixel values (4px, 8px, etc.) for border-radius
- Don't apply different radius values to corners of the same element without clear intent
- Don't use extreme radius values outside the defined scale
- Don't apply radius to elements smaller than 24px (can distort appearance)
- Don't mix radius scales within a component family
- Don't override radius values at different breakpoints without design rationale
- Don't apply radius to text-only elements (text itself shouldn't have rounded backgrounds)
- Don't use `--radius-full` for non-circular elements

## Responsive Radius Behavior

Border radius scales naturally with component size. Use consistent tokens across all screen sizes:

| Breakpoint | Standard | Large |
|-----------|----------|-------|
| Mobile | `--radius-default` | `--radius-lg` |
| Tablet | `--radius-default` | `--radius-lg` |
| Desktop | `--radius-default` | `--radius-xl` |

## Implementation Examples

### CSS

```css
/* Single corner */
border-top-left-radius: var(--radius-default);

/* All corners */
border-radius: var(--radius-default);

/* Different corners */
border-radius: var(--radius-lg) var(--radius-default);
```

### Combined with Shadows

```css
/* Card with radius and elevation */
border-radius: var(--radius-default);
box-shadow: var(--shadow-sm);

/* Modal with large radius and strong shadow */
border-radius: var(--radius-xl);
box-shadow: var(--shadow-lg);
```

### Dynamic Radius (Responsive)

```css
/* Mobile: standard radius */
border-radius: var(--radius-default);

/* Desktop: larger radius for larger surface */
@media (min-width: 1024px) {
  border-radius: var(--radius-lg);
}
```

## Accessibility Considerations

- Border radius should never reduce touch targets below 44x44px (mobile minimum)
- Avoid applying radius to focus indicators unless intentional
- Ensure sufficient contrast between element border and background
- Test radius appearance on different background colors and images
- Document any non-standard radius choices with design rationale

## Related

- [Elevation](./elevation.md) - Shadow system that pairs with radius
- [Spacing](./spacing.md) - Interior spacing within rounded components
- [Color](./color.md) - Border color relationships
- [Motion](./motion.md) - Transitions applied to radius changes
