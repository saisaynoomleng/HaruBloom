import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { expect } from 'storybook/test';

const meta: Meta<typeof ComingSoon> = {
  title: 'Components/Shared/ComingSoon',
  tags: ['autodocs'],
  component: ComingSoon,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Render as a placeholder for under construction pages',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const image = canvas.getByRole('img');
    const link = canvas.getByRole('link');

    await expect(image).toBeInTheDocument();
    await expect(image).toHaveAttribute('src', '/coming-soon.svg?w=3840&q=75');
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/');
  },
};
