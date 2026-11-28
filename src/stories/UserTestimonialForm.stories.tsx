import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TestimonialForm } from '@/components/forms/user/TestimonialForm';
import { expect, fn, screen } from 'storybook/test';

const meta: Meta<typeof TestimonialForm> = {
  title: 'Forms/User/Testimonial',
  component: TestimonialForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Testimonial form for the user to leave a review',
      },
    },
  },

  args: {
    className: 'min-w-100',
    action: fn(),
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    action: {
      control: false,
      description: 'Server action to be rendered',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const title = canvas.getByLabelText(/title/i);
    const body = canvas.getByLabelText(/description/i);
    const submit = canvas.getByRole('button', { name: /submit/i });

    await expect(title).toBeInTheDocument();
    await expect(body).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const title = canvas.getByLabelText(/title/i);
    const body = canvas.getByLabelText(/description/i);
    const submit = canvas.getByRole('button', { name: /submit/i });

    await userEvent.type(title, 'I finally feel confident practicing English');
    await userEvent.type(
      body,
      "It's always been a struggle for me to practice English in private as I'm kinda a shy person.",
    );
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      title: 'I finally feel confident practicing English',
      body: `It's always been a struggle for me to practice English in private as I'm kinda a shy person.`,
    });
  },
};
