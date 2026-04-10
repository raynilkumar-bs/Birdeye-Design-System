# Elevation

## Metadata
- **Name:** ElevationShowcase
- **Category:** Atom
- **Status:** Stable
- **Source:** `src/components/Elevation/ElevationShowcase.tsx`

## Overview
### When to use
- Display shadow hierarchy and depth system in design documentation
- Show elevation best practices and appropriate use cases
- Create visual guides for component elevation states
- Demonstrate how elevation creates information hierarchy
- Compare all shadow levels side-by-side for consistency

### When NOT to use
- For applying shadows to actual UI components (use token values directly)
- In production applications as a data display component
- When a single elevation level is needed (use ElevationCard instead)

## Anatomy
- **ElevationCard Container:** Single card demonstrating one shadow level
- **Card Label:** Text identifying shadow level and its token name
- **Card Content:** Background area showing the shadow effect
- **Grid Layout:** Multi-card arrangement showing all levels
- **Hierarchy Demo:** Example section showing elevation usage patterns

## ElevationCard Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `level` | `'xs' \| 'sm' \| 'md' \| 'lg'` | required | Shadow elevation level to display |
| `label` | `string` | auto | Custom label for the card |

## ElevationShowcase Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showSpecial` | `boolean` | `false` | Include special elevation values (hover, focus states) |
| `showHierarchy` | `boolean` | `true` | Display usage hierarchy examples |

## Tokens Used

| Token | Controls |
|-------|----------|
| `--color-bg-primary` | Card background color |
| `--color-bg-secondary` | Secondary background in comparisons |
| `--color-bg-code` | Code block background in documentation |
| `--color-text-primary` | Card title and main text |
| `--color-text-secondary` | Secondary labels and metadata |
| `--color-text-tertiary` | Tertiary text and captions |
| `--font-family` | Primary typeface for labels |
| `--font-family-mono` | Monospace font for token names |
| `--font-weight-bold` | Card heading weight |
| `--font-weight-regular` | Card text weight |
| `--text-heading-sm` | Card title size and line height |
| `--text-body` | Card body text size |
| `--text-sm` | Small text for token names |
| `--tracking-tight` | Tight spacing for titles |
| `--tracking-wide` | Wide spacing for emphasis |
| `--radius-md` | Card border radius |
| `--radius-lg` | Larger radius for featured cards |
| `--radius-xl` | Extra large radius for showcase container |
| `--space-3` | Small padding within cards |
| `--space-4` | Standard card padding |
| `--space-5` | Larger card padding |
| `--space-8` | Grid gap between cards |
| `--space-9` | Section spacing |
| `--space-10` | Large container spacing |
| `--space-13` | Extra large spacing |
| `--size-elevation-xs` | Extra small shadow depth |
| `--size-elevation-sm` | Small shadow depth |
| `--size-elevation-md` | Medium shadow depth |
| `--size-elevation-lg` | Large shadow depth |
| `--shadow-xs` | Extra small shadow (1-2px blur) |
| `--shadow-sm` | Small shadow (4-6px blur) |
| `--shadow-md` | Medium shadow (8-12px blur) |
| `--shadow-lg` | Large shadow (16-24px blur) |
| `--shadow-hover` | Hover elevation shadow |
| `--duration-slow` | Slow transition for elevation changes |
| `--easing-default` | Standard easing curve |
| `--transform-lift` | Scale/translate for elevated state |

## States

| State | Appearance | Token Changes |
|-------|------------|----------------|
| Default | Flat card with base shadow | Shadow level token applied |
| Hover | Lifted appearance with enhanced shadow | `--transform-lift` applied, shadow increased |
| Focus | Outline ring around card | `--color-border-focus` outline visible |
| Interactive | Smooth transitions between states | `--duration-slow` easing applied |

## Code Example

```tsx
import { 
  ElevationCard, 
  ElevationShowcase 
} from '@aero-ds/components';

export function ElevationDemo() {
  return (
    <>
      {/* Single elevation level display */}
      <ElevationCard level="md" label="Medium Elevation" />
      
      {/* All elevation levels */}
      <ElevationShowcase 
        showSpecial={false}
        showHierarchy={true}
      />
      
      {/* With special states */}
      <ElevationShowcase 
        showSpecial={true}
        showHierarchy={true}
      />
    </>
  );
}
```

## Usage Examples

### When to use each level

**XS (Extra Small):** 
- Subtle depth for hover states
- Minimal visual emphasis needed
- Compact UI layouts

**SM (Small):**
- Regular component elevation
- Cards and modules
- Moderate emphasis

**MD (Medium):**
- Modals and dialogs
- Featured components
- Secondary elevation level

**LG (Large):**
- Full-screen overlays
- Floating action buttons
- Maximum visual hierarchy

### Hierarchy Pattern

Elevation should follow information importance:
1. Base layer (no shadow)
2. Interactive elements (xs-sm)
3. Floating elements (md)
4. Modals/overlays (lg)

## Cross-References
- [Button](./button.md) — Uses elevation on hover
- [Color Palette](./color-palette.md) — Color system reference
- [Typography](./typography.md) — Text in elevation cards
