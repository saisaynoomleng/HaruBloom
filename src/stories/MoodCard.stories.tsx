import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { ModeCard } from '@/components/shared/ModeCard';
import { mockLearningModeCard } from '@/lib/data/storybookMockData';

const meta: Meta<typeof ModeCard> = {
  title: 'Components/Shared/ModeCard',
  component: ModeCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'To display Learning Mode & Correction Style on the website',
      },
    },
  },

  args: {
    className: 'w-100',
    type: 'image',
    detail: mockLearningModeCard,
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    detail: {
      control: false,
      description:
        'Learning Mode or Correction Style data coming from Sanity Content Lake',
    },

    type: {
      control: 'boolean',
      options: ['form', 'desc'],
      description: 'Whether to render in a form or as description card',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const title = canvas.getByText(/soft breeze/i);
    const excerpt = canvas.getByTestId(/excerpt/i);
    const image = canvas.getByRole('img');

    await expect(title).toBeInTheDocument();
    await expect(excerpt).toBeInTheDocument();
    await expect(image).toBeInTheDocument();
    await expect(image).toHaveAttribute(
      'src',
      expect.stringContaining('cdn.sanity.io'),
    );
  },
};

export const Desc: Story = {
  args: {
    type: 'desc',
  },
  play: async ({ canvas }) => {
    const title = canvas.getByText(/soft breeze/i);
    const body = canvas.getByTestId(/body/i);
    const features = canvas.getAllByTestId(/feature/i);

    await expect(title).toBeInTheDocument();
    await expect(body).toBeInTheDocument();
    await expect(features).toHaveLength(3);
  },
};
