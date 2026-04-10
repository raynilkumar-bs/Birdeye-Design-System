import type { Meta, StoryObj } from '@storybook/react';
import { ElevationCard, ElevationShowcase } from './Elevation';

/* --------------------------------------------------------------------------
   Single card (interactive)
   -------------------------------------------------------------------------- */
const cardMeta: Meta<typeof ElevationCard> = {
  title: 'Tokens/Elevation',
  component: ElevationCard,
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'light gray', values: [{ name: 'light gray', value: '#f5f5f5' }] },
  },
  argTypes: {
    level: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg'],
    },
  },
  tags: ['autodocs'],
};

export default cardMeta;
type CardStory = StoryObj<typeof ElevationCard>;

export const ExtraSmall: CardStory = { args: { level: 'xs' } };
export const Small: CardStory = { args: { level: 'sm' } };
export const Medium: CardStory = { args: { level: 'md' } };
export const Large: CardStory = { args: { level: 'lg' } };

/* --------------------------------------------------------------------------
   Full showcase
   -------------------------------------------------------------------------- */
export const Overview: StoryObj<typeof ElevationShowcase> = {
  render: () => <ElevationShowcase showSpecial={true} />,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'light gray', values: [{ name: 'light gray', value: '#f5f5f5' }] },
  },
};

/* --------------------------------------------------------------------------
   Comparison — side by side
   -------------------------------------------------------------------------- */
export const Comparison: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' }}>
      <ElevationCard level="xs" />
      <ElevationCard level="sm" />
      <ElevationCard level="md" />
      <ElevationCard level="lg" />
    </div>
  ),
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'light gray', values: [{ name: 'light gray', value: '#f5f5f5' }] },
  },
};

/* --------------------------------------------------------------------------
   Interactive hover demo
   -------------------------------------------------------------------------- */
export const HoverTransition: StoryObj = {
  render: () => (
    <div style={{ textAlign: 'center' }}>
      <p
        className="aero-body2-medium"
        style={{ color: 'var(--color-gray-100)', marginBottom: 24 }}
      >
        Hover over the card to see the shadow transition from sm → lg
      </p>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 280,
          height: 160,
          background: 'var(--color-gray-0)',
          borderRadius: 12,
          boxShadow: 'var(--shadow-sm)',
          transition: 'box-shadow 0.3s ease, transform 0.3s ease',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
          e.currentTarget.style.transform = 'translateY(-4px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <span className="aero-body1-medium">Hover me</span>
      </div>
    </div>
  ),
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'light gray', values: [{ name: 'light gray', value: '#f5f5f5' }] },
  },
};
