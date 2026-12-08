import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UserBloomlistCard } from '@/components/user/UserBloomlistCard';
import { expect, fn, screen } from 'storybook/test';
import { mockUUID } from '@/lib/data/storybookMockData';

const meta: Meta<typeof UserBloomlistCard> = {
  title: 'Components/User/BloomlistCard',
  component: UserBloomlistCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Bloomlist card for the user that shows the total todo-lists',
      },
    },
  },

  args: {
    className: 'min-w-100',
    name: 'Learn English',
    totalTodos: 6,
    deleteAction: fn(),
    id: mockUUID,
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    name: {
      control: 'text',
      description: 'Name of the list',
    },

    totalTodos: {
      control: 'number',
      description: 'Total todos in this Bloomlist',
    },

    deleteAction: {
      control: false,
      description: 'Server action to delete the list',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByText(/learn english/i);
    const total = canvas.getByText(/6/);
    const deleteBtn = canvas.getByRole('button');

    await expect(name).toBeInTheDocument();
    await expect(total).toBeInTheDocument();
    await expect(deleteBtn).toBeInTheDocument();
  },
};

export const DeleteAction: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const deleteBtn = canvas.getByRole('button');

    await expect(deleteBtn).toBeInTheDocument();
    await userEvent.click(deleteBtn);

    const confirmDelete = screen.getByRole('button', { name: /delete/i });
    await expect(confirmDelete).toBeInTheDocument();

    await userEvent.click(confirmDelete);

    await expect(args.deleteAction).toHaveBeenCalledWith(mockUUID);
  },
};

export const cancelDeletion: Story = {
  play: async ({ canvas, userEvent }) => {
    const deleteBtn = canvas.getByRole('button');

    await expect(deleteBtn).toBeInTheDocument();
    await userEvent.click(deleteBtn);

    const cancel = screen.getByRole('button', { name: /cancel/i });
    await expect(cancel).toBeInTheDocument();

    await userEvent.click(cancel);
  },
};
