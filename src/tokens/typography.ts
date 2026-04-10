/**
 * Aero Design System — Typography Token Map
 * Extracted from Figma text styles.
 */

export type FontWeight = 'light' | 'regular' | 'medium' | 'bold';

export interface TypeStyle {
  fontSize: number;
  lineHeight: number;
  letterSpacing: string;
  fontFamily: string;
  weights: FontWeight[];
}

/** Web & Mobile Android — Roboto */
export const webTypography: Record<string, TypeStyle> = {
  display: {
    fontSize: 32,
    lineHeight: 48,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['regular', 'medium', 'bold'],
  },
  h1: {
    fontSize: 24,
    lineHeight: 36,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['regular', 'medium', 'bold'],
  },
  h2: {
    fontSize: 20,
    lineHeight: 30,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['regular', 'medium', 'bold'],
  },
  h3: {
    fontSize: 18,
    lineHeight: 26,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['regular', 'medium', 'bold'],
  },
  body1: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['regular', 'medium', 'bold'],
  },
  body2: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['light', 'regular', 'medium', 'bold'],
  },
  small: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: '-0.02em',
    fontFamily: 'Roboto',
    weights: ['regular', 'medium', 'bold'],
  },
} as const;

/** Mobile iOS — SF Pro */
export const iosTypography: Record<string, TypeStyle> = {
  display: {
    fontSize: 28,
    lineHeight: 42,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  h1: {
    fontSize: 24,
    lineHeight: 36,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  h2: {
    fontSize: 20,
    lineHeight: 30,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  h3: {
    fontSize: 18,
    lineHeight: 27,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  body1: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  body2: {
    fontSize: 14,
    lineHeight: 21,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  small: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
  tiny: {
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: '0',
    fontFamily: 'SF Pro',
    weights: ['regular', 'medium', 'bold'],
  },
} as const;

export const fontWeightMap: Record<FontWeight, number> = {
  light: 300,
  regular: 400,
  medium: 500,
  bold: 700,
};
