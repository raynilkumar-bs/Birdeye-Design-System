# Color Palette

## Metadata
- **Name:** ColorPalette
- **Category:** Atom
- **Status:** Stable
- **Source:** `src/components/ColorPalette/ColorPalette.tsx`

## Overview
### When to use
- Display color families and their tonal variations in documentation or design tools
- Reference swatches for design consistency verification
- Show all available colors in the design system at once (AllColors variant)
- Create color picking interfaces or color reference guides

### When NOT to use
- For applying colors directly to UI components (use theme tokens instead)
- When rendering large lists of dynamic colors with performance concerns
- For interactive color selection in applications (use specialized color picker)

## Anatomy
- **Swatch Grid:** Rectangular layout of color blocks
- **Swatch Card:** Individual color block with name and hex value
- **Label Area:** Text displaying color family name, token name, and hex value
- **Hover State:** Lift effect and shadow on swatch interaction

## Tokens Used

| Token | Controls |
|-------|----------|
| `--color-text-primary` | Color name and hex value text color |
| `--color-border-default` | Grid cell borders and separators |
| `--font-family` | Primary typeface for labels |
| `--font-family-mono` | Monospace font for hex value display |
| `--font-weight-semibold` | Color name text weight |
| `--font-weight-regular` | Hex value text weight |
| `--text-heading-sm` | Color family heading size |
| `--text-sm` | Hex value and metadata text size |
| `--leading-snug` | Compact line height for labels |
| `--radius-default` | Swatch card border radius |
| `--space-4` | Small spacing between elements |
| `--space-5` | Standard swatch padding |
| `--space-6` | Medium spacing in grid |
| `--space-12` | Large grid row gap |
| `--size-swatch` | Default swatch block dimensions |
| `--size-grid-min-sm` | Minimum grid column width |
| `--border-thin` | Grid border width |
| `--duration-normal` | Hover transition duration |
| `--easing-default` | Transition easing curve |
| `--shadow-hover` | Hover state shadow elevation |
| `--transform-lift` | Hover state lift transform |
| `--opacity-muted` | Opacity for disabled/secondary swatches |

## Props / API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `family` | `ColorFamily` | required | Specific color family to display (e.g., 'primary', 'neutral', 'semantic') |
| `showLabel` | `boolean` | `true` | Show color names and hex values |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Swatch card size |

## AllColors Component

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showSpecial` | `boolean` | `false` | Include special/reserved colors in display |
| `grouping` | `'family' \| 'usage'` | `'family'` | Group colors by family or semantic usage |

## States

| State | Appearance | Token Changes |
|-------|------------|----------------|
| Default | Flat swatch with label | Base colors applied, no elevation |
| Hover | Lifted appearance with shadow | `--transform-lift` applied, `--shadow-hover` elevation |
| Focus | Outline ring on swatch (keyboard nav) | `--color-border-focus` outline visible |
| Disabled | Muted opacity, no interaction | `--opacity-muted` overlay applied |

## Code Example

```tsx
import { ColorPalette, AllColors } from '@aero-ds/components';

export function ColorPaletteDemo() {
  return (
    <>
      <ColorPalette family="primary" size="md" />
      <ColorPalette family="neutral" size="md" />
      <ColorPalette family="semantic" size="sm" />
      
      <AllColors grouping="family" showSpecial={false} />
    </>
  );
}
```

## Cross-References
- [Button](./button.md) — Uses color palette tokens
- [Typography](./typography.md) — Text rendering in labels
- [Elevation](./elevation.md) — Hover shadow states
