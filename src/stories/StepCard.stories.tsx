import { StepCard } from '@/components/shared/StepCard';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof StepCard> = {
  title: 'Components/Shared/StepCard',
  component: StepCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A card to display step by steps actions on the web page',
      },
    },
  },

  args: {
    media: {
      src: '/home-page/set-up-profile.svg',
      alt: 'a person typing on a keyboard',
    },
    step: 2,
    hasShadow: false,
    body: 'Keep track of your personal goals',
    hasCTA: false,
    stepTitle: 'Set up profile',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    media: {
      control: 'object',
      table: {
        type: {
          summary: 'Image to disaply on a card',
          detail: `
            src: string;
            alt: string;
          `,
        },
      },
    },

    step: {
      control: 'number',
      description: 'Step Count',
    },

    hasShadow: {
      control: 'boolean',
      description: 'Whether a card has box shadow',
    },

    body: {
      control: 'text',
      description: 'Card excerpt text',
    },

    hasCTA: {
      control: 'boolean',
      description: 'Whether a card has call to action button',
    },

    callToAction: {
      control: 'object',
      table: {
        type: {
          summary: 'Call to action label and href',
          detail: `
            label: string;
            href: string;
          `,
        },
      },
    },

    stepTitle: {
      control: 'text',
      description: 'Card main title',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const image = canvas.getByRole('img');
    const step = canvas.getByText(/02/i);
    const title = canvas.getByText(/set up profile/i);
    const body = canvas.getByText(/keep track of your personal goals/i);

    await expect(image).toBeInTheDocument();
    await expect(image).toHaveAttribute(
      'src',
      '/home-page/set-up-profile.svg?w=256&q=75',
    );
    await expect(image).toHaveAttribute('alt', 'a person typing on a keyboard');

    await expect(step).toHaveTextContent('02');
    await expect(title).toBeInTheDocument();
    await expect(body).toBeInTheDocument();
  },
};

export const HasShadow: Story = {
  args: {
    hasShadow: true,
  },
};

export const HasCTA: Story = {
  args: {
    hasCTA: true,
    callToAction: {
      label: 'Learn more',
      href: '/',
    },
    hasShadow: true,
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link');

    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/');
  },
};
