import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { SignInForm } from '@/components/forms/SignInForm';
import { SignUpForm } from '@/components/forms/SignUpForm';

const meta: Meta<typeof SignUpForm> = {
  title: 'Forms/Shared/SignUpForm',
  component: SignUpForm,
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
      description: 'Action to be rendered in server action.',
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
    const name = canvas.getByLabelText(/full name/i);
    const username = canvas.getByLabelText(/what should we call you?/i);
    const email = canvas.getByLabelText(/email/i);
    const password = canvas.getByTestId(/password/i);
    const confirmPassword = canvas.getByLabelText(/confirm password/i);
    const signUp = canvas.getByRole('button', { name: /sign up/i });
    const signIn = canvas.getByRole('link', {
      name: /sign in/i,
    });

    await expect(name).toBeInTheDocument();
    await expect(username).toBeInTheDocument();
    await expect(email).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(confirmPassword).toBeInTheDocument();
    await expect(signUp).toBeInTheDocument();

    await expect(signIn).toBeInTheDocument();
    await expect(signIn).toHaveAttribute('href', '/sign-in');
  },
};

export const Invalid: Story = {
  play: async ({ canvas, userEvent }) => {
    const signUp = canvas.getByRole('button', { name: /sign up/i });

    await expect(signUp).toBeInTheDocument();

    await userEvent.click(signUp);
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const name = canvas.getByLabelText(/full name/i);
    const username = canvas.getByLabelText(/what should we call you?/i);
    const email = canvas.getByLabelText(/email/i);
    const password = canvas.getByTestId(/password/i);
    const confirmPassword = canvas.getByLabelText(/confirm password/i);
    const signUp = canvas.getByRole('button', { name: /sign up/i });

    await expect(name).toBeInTheDocument();
    await expect(username).toBeInTheDocument();
    await expect(email).toBeInTheDocument();
    await expect(password).toBeInTheDocument();
    await expect(confirmPassword).toBeInTheDocument();
    await expect(signUp).toBeInTheDocument();

    await userEvent.type(name, 'john doe');
    await userEvent.type(username, 'superJohn');
    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.type(password, 'secret12345');
    await userEvent.type(confirmPassword, 'secret12345');
    await userEvent.click(signUp);

    await expect(args.action).toHaveBeenCalledWith({
      name: 'john doe',
      username: 'superJohn',
      email: 'johndoe@mail.com',
      password: 'secret12345',
      confirmPassword: 'secret12345',
    });

    await expect(name).toHaveValue('');
    await expect(username).toHaveValue('');
    await expect(password).toHaveValue('');
    await expect(confirmPassword).toHaveValue('');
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
