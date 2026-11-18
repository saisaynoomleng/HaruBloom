import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { ForgetPasswordForm } from '@/components/forms/ForgetPasswordForm';

const meta: Meta<typeof ForgetPasswordForm> = {
  title: 'Forms/Shared/ForgetPasswordForm',
  component: ForgetPasswordForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'User Sign in form',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="min-w-100">
        <Story />
      </div>
    ),
  ],

  args: {
    requestPasswordResetAction: fn(),
    checkVerificationAction: fn(),
    resetPasswordAction: fn(),
  },

  argTypes: {
    requestPasswordResetAction: {
      control: false,
      description: 'Action to be handled by Better Auth.',
    },

    checkVerificationAction: {
      control: false,
      description: 'Action to be handled by Better Auth.',
    },

    resetPasswordAction: {
      control: false,
      description: 'Action to be handled by Better Auth.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', {
      name: /request otp/i,
    });

    await expect(email).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const OTP: Story = {
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', {
      name: /request otp/i,
    });

    await expect(email).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.click(submit);
  },
};

export const ResetPassword: Story = {
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', {
      name: /request otp/i,
    });

    await expect(email).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.click(submit);

    const code = canvas.getByLabelText(/verification code/i);
    const verify = canvas.getByRole('button', { name: /verify/i });

    await expect(code).toBeInTheDocument();
    await expect(verify).toBeInTheDocument();

    await userEvent.type(code, '123456');
    await userEvent.click(verify);

    const password = canvas.getByTestId(/password/i);
    const confirmPassword = canvas.getByTestId(/confirm/);

    await expect(password).toBeInTheDocument();
    await expect(confirmPassword).toBeInTheDocument();
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const email = canvas.getByLabelText(/email/i);
    const submit = canvas.getByRole('button', {
      name: /request otp/i,
    });

    await expect(email).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.click(submit);

    await expect(args.requestPasswordResetAction).toHaveBeenCalledWith({
      email: 'johndoe@mail.com',
    });

    const code = canvas.getByLabelText(/verification code/i);
    const verify = canvas.getByRole('button', { name: /verify/i });

    await expect(code).toBeInTheDocument();
    await expect(verify).toBeInTheDocument();

    await userEvent.type(code, '123456');
    await userEvent.click(verify);

    await expect(args.checkVerificationAction).toHaveBeenCalledWith({
      email: 'johndoe@mail.com',
      type: 'forget-password',
      otp: '123456',
    });

    const password = canvas.getByTestId(/password/i);
    const confirmPassword = canvas.getByTestId(/confirm/);
    const setNewPassword = canvas.getByRole('button', {
      name: /set new password/i,
    });

    await expect(password).toBeInTheDocument();
    await expect(confirmPassword).toBeInTheDocument();

    await userEvent.type(password, 'Secret123%');
    await userEvent.type(confirmPassword, 'Secret123%');

    await userEvent.click(setNewPassword);

    await expect(args.resetPasswordAction).toHaveBeenCalledWith({
      email: 'johndoe@mail.com',
      otp: '123456',
      password: 'Secret123%',
      confirmPassword: 'Secret123%',
    });
  },
};
