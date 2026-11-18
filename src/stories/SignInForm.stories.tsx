import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { SignInForm } from '@/components/forms/SignInForm';

const meta: Meta<typeof SignInForm> = {
  title: 'Forms/Shared/SignInForm',
  component: SignInForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'User Sign in form',
      },
    },
  },

  args: {
    className: 'w-100',
    action: fn(),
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
    const password = canvas.getByLabelText(/password/i);
    const signIn = canvas.getByRole('button', { name: /sign in/i });
    const link = canvas.getByRole('link');

    await expect(email).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(signIn).toBeInTheDocument();
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/reset-password');
  },
};

export const Invalid: Story = {
  play: async ({ canvas, userEvent }) => {
    const signIn = canvas.getByRole('button', { name: /sign in/i });

    await expect(signIn).toBeInTheDocument();

    await userEvent.click(signIn);
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const email = canvas.getByLabelText(/email/i);
    const password = canvas.getByLabelText(/password/i);
    const signIn = canvas.getByRole('button', { name: /sign in/i });

    await expect(email).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(signIn).toBeInTheDocument();

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.type(password, 'secret12345');
    await userEvent.click(signIn);

    await expect(args.action).toHaveBeenCalledWith({
      email: 'johndoe@mail.com',
      password: 'secret12345',
    });

    await expect(email).toHaveValue('');
    await expect(password).toHaveValue('');
  },
};
