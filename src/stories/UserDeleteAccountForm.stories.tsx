import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DeleteUserForm } from '@/components/forms/user/profile/DeleteUserForm';
import { expect, fn, screen } from 'storybook/test';

const meta: Meta<typeof DeleteUserForm> = {
  title: 'Forms/User/DeleteUser',
  component: DeleteUserForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Delete user account form',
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
    const dialog = canvas.getByRole('button', {
      name: /delete account/i,
    });

    await expect(dialog).toBeInTheDocument();
  },
};

export const Delete: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const dialog = canvas.getByRole('button', {
      name: /delete account/i,
    });

    await expect(dialog).toBeInTheDocument();

    await userEvent.click(dialog);

    const cancel = screen.getByRole('button', { name: /cancel/i });
    const proceed = screen.getByRole('button', { name: /proceed/i });

    await expect(cancel).toBeInTheDocument();
    await expect(proceed).toBeInTheDocument();

    await userEvent.click(proceed);

    await expect(args.action).toHaveBeenCalled();
  },
};
