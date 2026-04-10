/**
 * Aero Design System — Elevation / Shadow Token Map
 * Extracted from Figma effect styles.
 */

export interface ShadowToken {
  /** CSS box-shadow value */
  value: string;
  /** Human-readable description */
  description: string;
  /** Raw properties from Figma */
  raw: {
    x: number;
    y: number;
    blur: number;
    spread: number;
    color: string;
  };
}

export const shadows: Record<string, ShadowToken> = {
  xs: {
    value: '0px 2px 12px 1px rgba(33, 33, 33, 0.06)',
    description: 'Very subtle — cards at rest, minimal depth',
    raw: { x: 0, y: 2, blur: 12, spread: 1, color: 'rgba(33, 33, 33, 0.06)' },
  },
  sm: {
    value: '0px 4px 8px 0px rgba(33, 33, 33, 0.18)',
    description: 'Subtle — hover states, small floating elements',
    raw: { x: 0, y: 4, blur: 8, spread: 0, color: 'rgba(33, 33, 33, 0.18)' },
  },
  md: {
    value: '0px 10px 24px 0px rgba(33, 33, 33, 0.20)',
    description: 'Elevated — dropdowns, popovers, tooltips',
    raw: { x: 0, y: 10, blur: 24, spread: 0, color: 'rgba(33, 33, 33, 0.20)' },
  },
  lg: {
    value: '0px 20px 34px 0px rgba(33, 33, 33, 0.16)',
    description: 'Most elevated — modals, dialogs, overlays',
    raw: { x: 0, y: 20, blur: 34, spread: 0, color: 'rgba(33, 33, 33, 0.16)' },
  },
} as const;

export const specialShadows = {
  mapMarker: {
    value: '0px 2px 2px 0px rgba(33, 33, 33, 0.35)',
    description: 'Map marker pins — tight, strong shadow',
  },
  gradient: {
    value: '4px 4px 40px 10px rgba(33, 33, 33, 0.20)',
    description: 'Decorative offset shadow with spread',
  },
} as const;

export type ShadowLevel = keyof typeof shadows;
