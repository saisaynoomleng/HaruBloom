import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ChangePasswordForm } from '@/components/forms/user/profile/ChangePasswordForm';
import { expect, fn, screen } from 'storybook/test';

const meta: Meta<typeof ChangePasswordForm> = {
  title: 'Forms/User/ChangePassword',
  component: ChangePasswordForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: "Change user's current password to new password",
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
      description: 'BetterAuth action',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const current = canvas.getByLabelText(/current/i);
    const newP = canvas.getByLabelText(/new/i);
    const submit = canvas.getByRole('button', {
      name: /save changes/i,
    });

    await expect(current).toBeInTheDocument();
    await expect(newP).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const MatchError: Story = {
  play: async ({ canvas, userEvent }) => {
    const current = canvas.getByLabelText(/current/i);
    const newP = canvas.getByLabelText(/new/i);
    const submit = canvas.getByRole('button', {
      name: /save changes/i,
    });

    await expect(current).toBeInTheDocument();
    await expect(newP).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(current, 'Secret123%');
    await userEvent.type(newP, 'Secret123%');
    await userEvent.click(submit);

    await expect(
      screen.getByText(/new password cannot be the same as old password/i),
    ).toBeInTheDocument();
    await expect(newP).toHaveAttribute('aria-invalid', 'true');
  },
};

export const FillForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const current = canvas.getByLabelText(/current/i);
    const newP = canvas.getByLabelText(/new/i);
    const submit = canvas.getByRole('button', {
      name: /save changes/i,
    });

    await expect(current).toBeInTheDocument();
    await expect(newP).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(current, 'Secret123%');
    await userEvent.type(newP, 'Secret1234%');
    await userEvent.click(submit);

    await expect(newP).toHaveAttribute('aria-invalid', 'false');
    await expect(args.action).toHaveBeenCalledWith({
      currentPassword: 'Secret123%',
      newPassword: 'Secret1234%',
      revokeOtherSessions: true,
    });
  },
};
