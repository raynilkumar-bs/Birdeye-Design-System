import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { label: 'Primary Button', variant: 'primary', size: 'md' },
};

export const Secondary: Story = {
  args: { label: 'Secondary Button', variant: 'secondary', size: 'md' },
};

export const Outline: Story = {
  args: { label: 'Outline Button', variant: 'outline', size: 'md' },
};

export const Danger: Story = {
  args: { label: 'Delete', variant: 'danger', size: 'md' },
};

export const Small: Story = {
  args: { label: 'Small', variant: 'primary', size: 'sm' },
};

export const Large: Story = {
  args: { label: 'Large Button', variant: 'primary', size: 'lg' },
};

export const Disabled: Story = {
  args: { label: 'Disabled', variant: 'primary', size: 'md', disabled: true },
};

/** All variants side-by-side */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button label="Primary" variant="primary" />
      <Button label="Secondary" variant="secondary" />
      <Button label="Outline" variant="outline" />
      <Button label="Danger" variant="danger" />
      <Button label="Disabled" variant="primary" disabled />
    </div>
  ),
};
