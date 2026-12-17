import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import { ContactUsForm } from '@/components/forms/ContactUsForm';
import { mockFormAction } from '@/lib/data/storybookMockData';

const meta: Meta<typeof ContactUsForm> = {
  title: 'Forms/Shared/ContactUsForm',
  component: ContactUsForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'User contact form',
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
    const fullname = canvas.getByLabelText(/full name/i);
    const email = canvas.getByLabelText(/email/i);
    const topic = canvas.getByLabelText(/topic/i);
    const subject = canvas.getByLabelText(/subject/i);
    const message = canvas.getByLabelText(/message/i);

    const submit = canvas.getByRole('button', { name: /send!/i });

    await expect(fullname).toBeInTheDocument();
    await expect(email).toBeInTheDocument();
    await expect(topic).toBeInTheDocument();
    await expect(subject).toBeInTheDocument();
    await expect(message).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', { name: /send!/i });

    await userEvent.click(submit);
    await expect(email).toHaveAttribute('aria-invalid', 'true');
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const fullname = canvas.getByLabelText(/full name/i);
    const email = canvas.getByLabelText(/email/i);
    const topic = canvas.getByRole('combobox');
    const subject = canvas.getByLabelText(/subject/i);
    const message = canvas.getByLabelText(/message/i);

    const submit = canvas.getByRole('button', { name: /send!/i });

    await expect(fullname).toBeInTheDocument();
    await expect(email).toBeInTheDocument();
    await expect(topic).toBeInTheDocument();
    await expect(subject).toBeInTheDocument();
    await expect(message).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(fullname, 'John Doe');
    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.click(topic);
    await userEvent.click(
      screen.getByRole('option', { name: 'Account or Billing' }),
    );
    await userEvent.type(subject, 'Partnership with HaruBloom');
    await userEvent.type(
      message,
      `I'm interested in partnership with HaruBloom`,
    );
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'johndoe@mail.com',
      topic: 'billing',
      subject: 'Partnership with HaruBloom',
      message: `I'm interested in partnership with HaruBloom`,
    });

    await expect(fullname).toHaveValue('');
    await expect(email).toHaveValue('');
    await expect(subject).toHaveValue('');
    await expect(message).toHaveValue('');
  },
};
