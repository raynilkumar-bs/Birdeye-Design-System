# Elevation Tokens

## Overview
Elevation tokens define shadow effects used to create depth and layering in the Aero Design System. These tokens establish a consistent visual hierarchy through shadow intensity and blur, helping users understand spatial relationships and interactive states.

## Layer 1 — Primitives (--ds-*)

| Token | Value | Z-Depth | Use Case | Notes |
|---|---|---|---|---|
| --ds-shadow-xs | 0 1px 2px rgba(0, 0, 0, 0.05) | 1 | Rest state cards, subtle elevation | Barely perceptible shadow |
| --ds-shadow-sm | 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06) | 2 | Hovered cards, tooltips | Subtle but visible |
| --ds-shadow-md | 0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06) | 4 | Dropdowns, popovers, modals | Clear elevation |
| --ds-shadow-lg | 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05) | 8 | Primary modals, significant layers | Strong elevation |
| --ds-shadow-xl | 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04) | 16 | Full-screen overlays, major dialogs | Very prominent |
| --ds-shadow-hover | 0 2px 8px rgba(0, 0, 0, 0.15) | 3 | Interactive element hover states | Used with transform-lift |

## Layer 2 — Semantic Aliases

| Token | References | Fallback | When to Use | Z-Depth |
|---|---|---|---|---|
| --shadow-xs | --ds-shadow-xs | 0 1px 2px rgba(0, 0, 0, 0.05) | Rest state cards | 1 |
| --shadow-sm | --ds-shadow-sm | 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06) | Hovered items | 2 |
| --shadow-md | --ds-shadow-md | 0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06) | Dropdowns, popovers | 4 |
| --shadow-lg | --ds-shadow-lg | 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05) | Modals, major layers | 8 |
| --shadow-xl | --ds-shadow-xl | 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04) | Full-screen overlays | 16 |
| --shadow-hover | --ds-shadow-hover | 0 2px 8px rgba(0, 0, 0, 0.15) | Hover elevation effect | 3 |

## Usage Examples

### Card Elevation
```css
/* Card at rest */
.card {
  background-color: var(--color-bg-primary);
  border-radius: 8px;
  box-shadow: var(--shadow-xs, 0 1px 2px rgba(0, 0, 0, 0.05));
  transition: all 0.15s ease;
}

/* Card on hover */
.card:hover {
  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06));
  transform: translateY(-2px);
}

/* Interactive card with elevation change */
.card.interactive {
  box-shadow: var(--shadow-xs);
  transition: box-shadow var(--duration-normal, 0.15s) var(--easing-default, ease),
              transform var(--duration-normal, 0.15s) var(--easing-default, ease);
}

.card.interactive:hover {
  box-shadow: var(--shadow-sm);
  transform: var(--transform-lift, translateY(-2px));
}
```

### Dropdown and Popover
```css
/* Dropdown menu */
.dropdown-menu {
  background-color: var(--color-bg-primary);
  border-radius: 8px;
  box-shadow: var(--shadow-md, 0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06));
  position: absolute;
  z-index: 10;
}

/* Popover tooltip */
.popover {
  background-color: var(--color-bg-primary);
  border-radius: 6px;
  box-shadow: var(--shadow-md);
  padding: var(--space-8, 16px);
}
```

### Modal Dialog
```css
/* Primary modal */
.modal {
  background-color: var(--color-bg-primary);
  border-radius: 12px;
  box-shadow: var(--shadow-lg, 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05));
  padding: var(--space-12, 32px);
  z-index: 50;
}

/* Full-screen modal overlay */
.modal-fullscreen {
  box-shadow: var(--shadow-xl, 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04));
}
```

### Button States
```css
/* Button at rest */
.button {
  background-color: var(--color-bg-interactive);
  box-shadow: var(--shadow-xs);
  transition: all var(--duration-normal, 0.15s) var(--easing-default, ease);
}

/* Button hover with elevation */
.button:hover {
  box-shadow: var(--shadow-hover, 0 2px 8px rgba(0, 0, 0, 0.15));
  transform: var(--transform-lift, translateY(-2px));
}

/* Button active/pressed */
.button:active {
  box-shadow: var(--shadow-xs);
  transform: var(--transform-press, scale(0.97));
}
```

### Floating Action Button
```css
/* Floating action button */
.fab {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: var(--color-bg-interactive);
  box-shadow: var(--shadow-md, 0 4px 6px rgba(0, 0, 0, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--duration-normal, 0.15s) var(--easing-default, ease);
  position: fixed;
  bottom: var(--space-10, 24px);
  right: var(--space-10, 24px);
}

.fab:hover {
  box-shadow: var(--shadow-lg);
  transform: var(--transform-lift, translateY(-2px));
}

.fab:active {
  transform: var(--transform-press, scale(0.97));
  box-shadow: var(--shadow-sm);
}
```

### Stacked Elements
```css
/* Multiple layered cards */
.card-stack {
  position: relative;
}

.card-stack > .card {
  position: absolute;
  transition: all var(--duration-normal, 0.15s) var(--easing-default, ease);
}

.card-stack > .card:nth-child(1) {
  z-index: 3;
  box-shadow: var(--shadow-sm);
  transform: rotate(-2deg) translateY(0);
}

.card-stack > .card:nth-child(2) {
  z-index: 2;
  box-shadow: var(--shadow-xs);
  transform: rotate(1deg) translateY(8px);
}

.card-stack > .card:nth-child(3) {
  z-index: 1;
  box-shadow: none;
  transform: translateY(16px);
}
```

### Accessibility: Reduced Motion
```css
/* Respect user motion preferences */
@media (prefers-reduced-motion: reduce) {
  .card,
  .button,
  .fab {
    transition: box-shadow var(--duration-fast, 0.1s) var(--easing-default, ease);
  }

  .card:hover,
  .button:hover,
  .fab:hover {
    transform: none;
  }
}
```

## Migration Guide

Replace hardcoded shadow values with elevation tokens:

| Old Code | New Token | Use Case |
|---|---|---|
| `box-shadow: none;` | `box-shadow: var(--shadow-xs);` | Rest state cards |
| `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);` | `box-shadow: var(--shadow-sm);` | Hovered elements |
| `box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);` | `box-shadow: var(--shadow-md);` | Dropdowns, popovers |
| `box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);` | `box-shadow: var(--shadow-lg);` | Modals |
| `box-shadow: 0 20px 25px rgba(0, 0, 0, 0.1);` | `box-shadow: var(--shadow-xl);` | Full-screen overlays |

### Migration Steps

1. **Audit shadows:** Find all `box-shadow` declarations
2. **Map to tokens:** Match shadow intensity to the appropriate elevation level
3. **Update rules:** Replace with `var(--shadow-*)` with appropriate fallback
4. **Test stacking:** Verify visual hierarchy on overlapping elements
5. **Accessibility check:** Ensure shadows don't impair readability
6. **Animation test:** Confirm shadow transitions are smooth and intentional
7. **Device testing:** Verify shadow rendering on low-light and high-contrast displays

### Elevation Best Practices

- **Layer clearly:** Use distinct shadow levels to show spatial relationships
- **Consistency:** Always use elevation tokens, never custom shadows
- **Motion combo:** Pair shadows with `--transform-lift` for interactive states
- **Dark mode:** Consider shadow opacity may need adjustment in dark themes
- **Performance:** Avoid excessive shadows on mobile devices (limit layers to 3-4)
- **Accessibility:** Ensure shadows don't reduce text contrast below WCAG standards
- **Z-index alignment:** Use shadow levels to match logical z-index order

### Z-Depth Scale Reference

- **Z1 (--shadow-xs):** Base cards, subtle separation
- **Z2 (--shadow-sm):** Hover states, modest elevation
- **Z3 (--shadow-hover):** Interactive element feedback
- **Z4 (--shadow-md):** Dropdowns, popovers, tooltips
- **Z8 (--shadow-lg):** Modals, panels, major overlays
- **Z16 (--shadow-xl):** Full-screen overlays, splash screens

This staggered approach ensures visual clarity while maintaining a coherent hierarchy.
