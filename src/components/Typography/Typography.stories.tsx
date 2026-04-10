import type { Meta, StoryObj } from '@storybook/react';
import { Typography } from './Typography';
import { webTypography, fontWeightMap } from '../../tokens/typography';

const meta: Meta<typeof Typography> = {
  title: 'Tokens/Typography',
  component: Typography,
  parameters: { layout: 'padded' },
  argTypes: {
    level: {
      control: 'select',
      options: ['display', 'h1', 'h2', 'h3', 'body1', 'body2', 'small'],
    },
    weight: {
      control: 'select',
      options: ['light', 'regular', 'medium', 'bold'],
    },
    color: { control: 'color' },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Typography>;

/* --------------------------------------------------------------------------
   Interactive playground
   -------------------------------------------------------------------------- */
export const Playground: Story = {
  args: {
    level: 'h1',
    weight: 'bold',
    children: 'The quick brown fox jumps over the lazy dog',
  },
};

/* --------------------------------------------------------------------------
   Full type scale overview
   -------------------------------------------------------------------------- */
export const TypeScale: Story = {
  name: 'Full Type Scale',
  render: () => {
    const levels = Object.keys(webTypography) as Array<keyof typeof webTypography>;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div>
          <p className="aero-small-medium" style={{ color: 'var(--color-gray-100)', marginBottom: 8 }}>
            Font: Roboto &middot; Letter-spacing: -0.02em
          </p>
        </div>

        {levels.map((level) => {
          const style = webTypography[level];
          return (
            <div key={level} style={{ borderBottom: '1px solid var(--color-gray-40)', paddingBottom: 24 }}>
              {/* Label row */}
              <div style={{ display: 'flex', gap: 16, alignItems: 'baseline', marginBottom: 12 }}>
                <span className="aero-small-bold" style={{ color: 'var(--color-blue-100)', minWidth: 70 }}>
                  {level}
                </span>
                <span className="aero-small-regular" style={{ color: 'var(--color-gray-100)' }}>
                  {style.fontSize}px / {style.lineHeight}px
                </span>
              </div>

              {/* Weight samples */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {style.weights.map((w) => (
                  <div key={w} style={{ display: 'flex', gap: 16, alignItems: 'baseline' }}>
                    <span
                      className="aero-small-regular"
                      style={{ color: 'var(--color-gray-90)', minWidth: 70, textAlign: 'right' }}
                    >
                      {w} ({fontWeightMap[w]})
                    </span>
                    <Typography level={level as any} weight={w}>
                      The quick brown fox jumps over the lazy dog
                    </Typography>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  },
};

/* --------------------------------------------------------------------------
   Semantic color usage examples
   -------------------------------------------------------------------------- */
export const SemanticColors: Story = {
  name: 'With Semantic Colors',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Typography level="h2" weight="bold">
        Default text color
      </Typography>
      <Typography level="body1" weight="regular" color="var(--color-gray-100)">
        Gray 100 — secondary text for descriptions and captions
      </Typography>
      <Typography level="body1" weight="medium" color="var(--color-blue-100)">
        Blue 100 — links and interactive text
      </Typography>
      <Typography level="body2" weight="medium" color="var(--color-red-100)">
        Red 100 — error messages and warnings
      </Typography>
      <Typography level="body2" weight="medium" color="var(--color-green-100)">
        Green 100 — success messages
      </Typography>
    </div>
  ),
};

/* --------------------------------------------------------------------------
   Individual levels as stories
   -------------------------------------------------------------------------- */
export const Display: Story = { args: { level: 'display', weight: 'bold', children: 'Display Bold 32px' } };
export const Heading1: Story = { args: { level: 'h1', weight: 'bold', children: 'Heading 1 Bold 24px' } };
export const Heading2: Story = { args: { level: 'h2', weight: 'medium', children: 'Heading 2 Medium 20px' } };
export const Heading3: Story = { args: { level: 'h3', weight: 'medium', children: 'Heading 3 Medium 18px' } };
export const Body1: Story = { args: { level: 'body1', weight: 'regular', children: 'Body 1 Regular 16px — the main body text style for paragraphs and general content across the application.' } };
export const Body2: Story = { args: { level: 'body2', weight: 'regular', children: 'Body 2 Regular 14px — secondary body text for supporting content, form labels, and metadata.' } };
export const Small: Story = { args: { level: 'small', weight: 'regular', children: 'Small Regular 12px — captions, timestamps, and helper text.' } };
