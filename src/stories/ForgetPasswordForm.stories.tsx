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

export const OTP: Story = {};
