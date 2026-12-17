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
    socialSignInAction: fn(),
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    action: {
      control: false,
      description: 'Action to be handled by Better Auth.',
    },

    socialSignInAction: {
      control: false,
      description: 'Sign in with Social Providers',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const username = canvas.getByLabelText(/username/i);
    const password = canvas.getByLabelText(/password/i);
    const signIn = canvas.getByRole('button', { name: /sign in/i });
    const link = canvas.getByRole('link', {
      name: /forget password/i,
    });
    const signUp = canvas.getByRole('link', {
      name: /create an account/i,
    });
    const checkbox = canvas.getByLabelText(/remember me/i);

    await expect(username).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(signIn).toBeInTheDocument();
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute('href', '/reset-password');
    await expect(signUp).toBeInTheDocument();
    await expect(signUp).toHaveAttribute('href', '/sign-up');
    await expect(checkbox).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  play: async ({ canvas, userEvent }) => {
    const signIn = canvas.getByRole('button', { name: /sign in/i });
    const username = canvas.getByLabelText(/username/i);
    const password = canvas.getByLabelText(/password/i);

    await expect(signIn).toBeInTheDocument();

    await userEvent.click(signIn);
    await expect(username).toHaveAttribute('aria-invalid', 'true');
    await expect(password).toHaveAttribute('aria-invalid', 'true');
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const username = canvas.getByLabelText(/username/i);
    const password = canvas.getByLabelText(/password/i);
    const signIn = canvas.getByRole('button', { name: /sign in/i });
    const checkbox = canvas.getByLabelText(/remember me/i);

    await expect(username).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(signIn).toBeInTheDocument();
    await expect(checkbox).toBeInTheDocument();

    await userEvent.type(username, 'johndoe');
    await userEvent.type(password, 'secret12345');
    await userEvent.click(checkbox);
    await userEvent.click(signIn);

    await expect(args.action).toHaveBeenCalledWith({
      username: 'johndoe',
      password: 'secret12345',
      remember: true,
    });

    await expect(username).toHaveValue('');
    await expect(password).toHaveValue('');
  },
};

export const SocialSignIn: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const google = canvas.getByRole('button', { name: /google/i });

    await userEvent.click(google);

    await expect(args.socialSignInAction).toHaveBeenCalledWith('google');
  },
};
