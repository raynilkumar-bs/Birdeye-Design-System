# Button

## Metadata
- **Name:** Button
- **Category:** Atom
- **Status:** Stable
- **Source:** `src/components/Button/Button.tsx`

## Overview
### When to use
- Trigger primary actions in forms, modals, and layouts
- Call users to action with clear, direct messaging
- Create visual hierarchy with variant options (primary, secondary, outline, danger)
- Provide size flexibility for different UI contexts (sm, md, lg)

### When NOT to use
- For navigation links (use `<a>` or Link component instead)
- For toggling state without submission (use Toggle or Switch component)
- For opening dropdowns or menus (use Menu Button component)

## Anatomy
- **Container:** Rounded rectangle with configurable padding and size
- **Text Label:** Center-aligned button text with font weight and size variants
- **Focus Ring:** Optional visible outline for keyboard navigation
- **Disabled State:** Reduced opacity overlay with cursor disabled

## Tokens Used

| Token | Controls |
|-------|----------|
| `--color-bg-interactive` | Primary button background color |
| `--color-bg-interactive-hover` | Primary button hover state background |
| `--color-text-inverse` | Text color on interactive backgrounds |
| `--color-bg-interactive-subtle` | Secondary button background |
| `--color-bg-interactive-subtle-hover` | Secondary button hover background |
| `--color-bg-danger` | Danger variant background color |
| `--color-bg-danger-hover` | Danger variant hover background |
| `--color-border-interactive` | Border color for outline variant |
| `--color-border-focus` | Focus ring border color |
| `--font-family` | Primary typeface stack |
| `--font-weight-medium` | Button text weight |
| `--tracking-tight` | Letter spacing for button text |
| `--text-body-sm` | Small button font size and line height |
| `--text-body` | Medium button font size and line height |
| `--text-body-lg` | Large button font size and line height |
| `--radius-md` | Border radius for medium buttons |
| `--radius-default` | Border radius for default buttons |
| `--radius-lg` | Border radius for large buttons |
| `--space-3` | Horizontal padding (sm) |
| `--space-5` | Horizontal padding (md) |
| `--space-7` | Horizontal padding (lg) |
| `--space-9` | Vertical padding (md) |
| `--space-11` | Vertical padding (lg) |
| `--border-default` | Border width for outline variant |
| `--duration-normal` | Standard transition duration |
| `--duration-fast` | Quick transition for press states |
| `--easing-default` | Easing curve for transitions |
| `--transform-press` | Scale transform on active state |
| `--opacity-disabled` | Opacity reduction for disabled state |
| `--shadow-hover` | Shadow elevation on hover |

## Props / API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'danger'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `label` | `string` | required | Button display text |
| `disabled` | `boolean` | `false` | Disable interactions and apply disabled styling |
| `onClick` | `(event: React.MouseEvent) => void` | — | Click event handler |
| `...ButtonHTMLAttributes` | — | — | All standard HTML button attributes (type, form, etc.) |

## States

| State | Appearance | Token Changes |
|-------|------------|----------------|
| Default | Solid background with text | Base color tokens applied |
| Hover | Slightly darker/brightened background | `--color-bg-interactive-hover` or variant hover token |
| Active (Press) | Reduced scale, darker shade | `--transform-press` scale applied, shadow enhanced |
| Focus-Visible | Outline ring around button | `--color-border-focus` outline, 2px width |
| Disabled | Faded appearance, no interaction | `--opacity-disabled` applied, cursor not-allowed |

## Code Example

```tsx
import { Button } from '@aero-ds/components';

export function ButtonDemo() {
  return (
    <>
      <Button variant="primary" size="md" label="Save Changes" onClick={() => {}} />
      <Button variant="secondary" size="md" label="Cancel" />
      <Button variant="outline" size="sm" label="Learn More" />
      <Button variant="danger" size="lg" label="Delete" disabled />
    </>
  );
}
```

## Cross-References
- [Typography](./typography.md) — Text styling
- [Color Palette](./color-palette.md) — Color system reference
- [Elevation](./elevation.md) — Shadow/depth for button states
