import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ChangeEmailForm } from '@/components/forms/user/profile/ChangeEmailForm';
import { expect, fn, screen } from 'storybook/test';

const meta: Meta<typeof ChangeEmailForm> = {
  title: 'Forms/User/ChangeEmail',
  component: ChangeEmailForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Change user email form',
      },
    },
  },

  args: {
    className: 'min-w-100',
    oldEmail: 'johndoe@mail.com',
    requestEmailChangeAction: fn(),
    changeEmailAction: fn(),
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    oldEmail: {
      control: 'text',
      description: "User's old email address",
    },

    requestEmailChangeAction: {
      control: false,
      description: 'BetterAuth action',
    },

    changeEmailAction: {
      control: false,
      description: 'BetterAuth action',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText(/new email/i);
    const requestBtn = canvas.getByRole('button', {
      name: /request verification/i,
    });

    await expect(email).toBeInTheDocument();
    await expect(requestBtn).toBeInTheDocument();
  },
};

export const OldEmailError: Story = {
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByLabelText(/new email/i);
    const requestBtn = canvas.getByRole('button', {
      name: /request verification/i,
    });

    await userEvent.type(email, 'johndoe@mail.com');
    await userEvent.click(requestBtn);

    await expect(
      screen.getByText(/new email cannot be the same as old email/i),
    ).toBeInTheDocument();
    await expect(email).toHaveAttribute('aria-invalid', 'true');
  },
};

export const OTPValidation: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const email = canvas.getByLabelText(/new email/i);
    const requestBtn = canvas.getByRole('button', {
      name: /request verification/i,
    });

    await userEvent.type(email, 'superjohn@mail.com');
    await userEvent.click(requestBtn);

    await expect(args.requestEmailChangeAction).toHaveBeenCalledWith({
      oldEmail: 'johndoe@mail.com',
      newEmail: 'superjohn@mail.com',
    });

    const code = canvas.getByLabelText(/verification code/i);
    const verifyBtn = canvas.getByRole('button', { name: /verify/i });

    await expect(code).toBeInTheDocument();
    await expect(verifyBtn).toBeInTheDocument();

    await userEvent.type(code, '123456');
    await userEvent.click(verifyBtn);

    await expect(args.changeEmailAction).toHaveBeenCalledWith({
      newEmail: 'superjohn@mail.com',
      otp: '123456',
    });
  },
};

export const ResendRequest: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const email = canvas.getByLabelText(/new email/i);
    const requestBtn = canvas.getByRole('button', {
      name: /request verification/i,
    });

    await userEvent.type(email, 'superjohn@mail.com');
    await userEvent.click(requestBtn);

    await expect(args.requestEmailChangeAction).toHaveBeenCalledWith({
      oldEmail: 'johndoe@mail.com',
      newEmail: 'superjohn@mail.com',
    });

    const resendBtn = canvas.getByTestId('resend-btn');

    await expect(resendBtn).toBeInTheDocument();

    await userEvent.click(resendBtn);
    await expect(canvas.getByTestId('resend-text')).toBeInTheDocument();
  },
};
