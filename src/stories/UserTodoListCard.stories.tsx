import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UserTodoListCard } from '@/components/user/UserTodoListCard';
import { expect, fn, screen, waitFor } from 'storybook/test';
import { mockUUID } from '@/lib/data/storybookMockData';

const meta: Meta<typeof UserTodoListCard> = {
  title: 'Components/User/UserTodoListCard',
  component: UserTodoListCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `User's Todo List that display todo list name, and able to do server actions.`,
      },
    },
  },

  args: {
    className: 'min-w-100',
    list: {
      name: 'Learn english',
      id: mockUUID,
    },
    editAction: fn(),
    deleteAction: fn(),
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    list: {
      control: 'object',
      table: {
        type: {
          summary: 'Todo list name, and id.',
          detail: `
            name: string;
            id: string;
          `,
        },
      },
    },

    editAction: {
      control: false,
      description: "Server action to edit the list's name",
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
    const editBtn = canvas.getByRole('button', { name: /edit/i });
    const deleteBtn = canvas.getByLabelText(/delete list button/i);

    await expect(name).toBeInTheDocument();
    await expect(editBtn).toBeInTheDocument();
    await expect(deleteBtn).toBeInTheDocument();
  },
};

export const Edit: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const editBtn = canvas.getByRole('button', { name: /edit/i });

    await expect(editBtn).toBeInTheDocument();

    await userEvent.click(editBtn);

    const title = screen.getByLabelText(/title/i);
    const submit = screen.getByRole('button', { name: /save changes/i });

    await expect(title).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.clear(title);
    await userEvent.type(title, 'New Learning plan');
    await userEvent.click(submit);

    await waitFor(() => {
      expect(args.editAction).toHaveBeenCalledWith({
        name: 'New Learning plan',
        id: mockUUID,
      });
    });
  },
};

export const Delete: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const deleteBtn = canvas.getByLabelText(/delete list button/i);

    await expect(deleteBtn).toBeInTheDocument();

    await userEvent.click(deleteBtn);

    const confirmDelete = screen.getByRole('button', { name: /delete/i });

    await expect(confirmDelete).toBeInTheDocument();

    await userEvent.click(confirmDelete);

    await waitFor(() => {
      expect(args.deleteAction).toHaveBeenCalledWith(mockUUID);
    });
  },
};
