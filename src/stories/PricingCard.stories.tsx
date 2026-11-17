import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PricingCard } from '@/components/shared/PricingCard';
import { mockPricingCard } from '@/lib/data/storybookMockData';
import { expect } from 'storybook/test';

const meta: Meta<typeof PricingCard> = {
  title: 'Components/Shared/PricingCard',
  component: PricingCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Pricing card to display subscriptions on the website',
      },
    },
  },

  args: {
    pricing: mockPricingCard,
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    pricing: {
      control: false,
      description: 'Pricing data coming from Sanity Content Lake',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const title = canvas.getByTestId(/title/i);
    const price = canvas.getByTestId(/price/i);
    const link = canvas.getByRole('link');
    const features = canvas.getAllByTestId(/feature/i);

    await expect(title).toHaveTextContent('Free');
    await expect(price).toHaveTextContent('$0');
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/sign-in');
    await expect(features).toHaveLength(10);
  },
};

export const Featured: Story = {
  args: {
    pricing: {
      ...mockPricingCard,
      isFeatured: true,
      name: 'basic',
      price: 9.99,
    },
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link');

    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/checkout?type=basic');
  },
};
