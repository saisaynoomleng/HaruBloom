import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { mockFormAction } from '@/lib/data/storybookMockData';

const meta: Meta<typeof NewsletterForm> = {
  title: 'Forms/Shared/NewslettersForm',
  component: NewsletterForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Newsletter Subscription Form',
      },
    },
  },

  args: {
    action: mockFormAction,
    className: 'w-100',
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    action: {
      control: false,
      description: 'Action to be rendered in server action.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', { name: /subscribe!/i });

    await expect(email).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', { name: /subscribe!/i });

    await userEvent.click(submit);
    await expect(email).toHaveAttribute('aria-invalid', 'true');
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', { name: /subscribe!/i });

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      email: 'johndoe@mail.com',
    });
  },
};
