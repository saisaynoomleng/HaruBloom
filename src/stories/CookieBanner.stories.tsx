import { CookieBanner } from '@/components/shared/CookieBanner';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof CookieBanner> = {
  title: 'Components/Shared/CookieBanner',
  component: CookieBanner,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Cookie banner to display & get consent over analytic data over user ',
      },
    },
  },

  args: {},
  argTypes: {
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
    const link = canvas.getByRole('link', { name: /privacy policy/i });
    const all = canvas.getByRole('button', { name: /accept all cookies/i });
    const essential = canvas.getByRole('button', { name: /only essentials/i });

    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/company/privacy-policy');
    await expect(all).toBeInTheDocument();
    await expect(essential).toBeInTheDocument();
  },
};
