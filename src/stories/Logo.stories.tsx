import { Logo } from '@/components/shared/Logo';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof Logo> = {
  title: 'Components/Shared/Logo',
  component: Logo,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'HaruBloom logo',
      },
    },
  },

  args: {},
  argTypes: {
    secondary: {
      control: 'boolean',
      description: 'Whether to render the secondary logo',
    },

    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link');
    const image = canvas.getByRole('img');

    await expect(link).toBeInTheDocument();
    await expect(image).toBeInTheDocument();

    await expect(image).toHaveAttribute('src', '/primary-logo.svg?w=3840&q=75');
    await expect(link).toHaveAttribute('href', '/');
  },
};

export const Secondary: Story = {
  args: { secondary: true },
  globals: {
    backgrounds: { value: 'dark' },
  },
  play: async ({ canvas }) => {
    const image = canvas.getByRole('img');

    await expect(image).toBeInTheDocument();

    await expect(image).toHaveAttribute(
      'src',
      '/secondary-logo.svg?w=3840&q=75',
    );
  },
};
