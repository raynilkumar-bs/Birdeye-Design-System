import type { Meta, StoryObj } from '@storybook/react';
import { ColorPalette, AllColors } from './ColorPalette';

/* --------------------------------------------------------------------------
   Single color family
   -------------------------------------------------------------------------- */
const meta: Meta<typeof ColorPalette> = {
  title: 'Tokens/ColorPalette',
  component: ColorPalette,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    family: {
      control: 'select',
      options: ['blue', 'red', 'purple', 'green', 'gray', 'yellow'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ColorPalette>;

export const Blue: Story = { args: { family: 'blue' } };
export const Red: Story = { args: { family: 'red' } };
export const Purple: Story = { args: { family: 'purple' } };
export const Green: Story = { args: { family: 'green' } };
export const Gray: Story = { args: { family: 'gray' } };
export const Yellow: Story = { args: { family: 'yellow' } };

/* --------------------------------------------------------------------------
   All colors overview
   -------------------------------------------------------------------------- */
const allMeta: Meta<typeof AllColors> = {
  title: 'Tokens/AllColors',
  component: AllColors,
  parameters: {
    layout: 'padded',
  },
};

export const Overview: StoryObj<typeof AllColors> = {
  render: () => <AllColors columns={2} />,
};

// Attach to the allMeta so Storybook registers it
Overview.parameters = allMeta.parameters;
