import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UserTodoCard } from '@/components/user/UserTodoCard';
import { expect, fn, screen } from 'storybook/test';
import { mockUUID } from '@/lib/data/storybookMockData';
import { not } from 'drizzle-orm';

const meta: Meta<typeof UserTodoCard> = {
  title: 'Components/User/TodoCard',
  component: UserTodoCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Todo card',
      },
    },
  },

  args: {
    className: 'min-w-100',
    name: 'Check Grammar',
    id: mockUUID,
    dueDate: new Date(),
    priority: 'low',
    note: 'asdf',
    isCompleted: false,
    completeAction: fn(),
    editAction: fn(),
    deleteAction: fn(),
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
    const name = canvas.getByText(/check grammar/i);
    const completeBtn = canvas.getByRole('button', { name: /mark complete/i });
    const editBtn = canvas.getByRole('button', { name: /edit/i });
    const deleteBtn = canvas.getByTestId(/delete/i);
    const priority = canvas.getByText(/priority — low/i);
    const date = canvas.getByText(/dec 07, 2026/i);
    const note = canvas.getByText(/note inside/i);

    await expect(name).toBeInTheDocument();
    await expect(completeBtn).toBeInTheDocument();
    await expect(editBtn).toBeInTheDocument();
    await expect(deleteBtn).toBeInTheDocument();
    await expect(priority).toBeInTheDocument();
    await expect(date).toBeInTheDocument();
    await expect(note).toBeInTheDocument();
  },
};

export const Completed: Story = {
  args: { isCompleted: true },
  play: async ({ canvas }) => {
    const name = canvas.getByText(/check grammar/i);
    const wrapper = canvas.getByTestId(/todo-card/i);

    await expect(name).toHaveClass('line-through');
    await expect(wrapper).toHaveClass('success-shadow');
    await expect(wrapper).not.toHaveClass('accent-shadow');
  },
};
