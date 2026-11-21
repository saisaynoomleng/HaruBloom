import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { UserTodoCard } from '@/components/user/UserTodoCard';

const meta: Meta<typeof UserTodoCard> = {
  title: 'Components/User/UserTodoCard',
  component: UserTodoCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `User's Todo task Card`,
      },
    },
  },

  args: {
    className: 'min-w-100',
    name: 'Review flashcards',
    completeAction: fn(),
    deleteAction: fn(),
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    name: {
      control: 'text',
      description: 'Title of the Todo list',
    },

    completeAction: {
      control: false,
      description: 'Sever action to mark the task is completed',
    },

    deleteAction: {
      control: false,
      description: 'Server action to delete the task',
    },

    dueDate: {
      control: 'date',
      description: 'Due date for the current task',
    },

    priority: {
      control: 'radio',
      options: ['low', 'medium', 'high'],
      table: {
        type: {
          summary: 'To mark the priority of the task',
          detail: `low | medium | high`,
        },
      },
    },

    note: {
      control: 'text',
      description: 'Note for the current task',
    },

    isCompleted: {
      control: 'boolean',
      description: 'Whether the current task is completed or not',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const name = canvas.getByText(/review flashcards/i);
    const completeBtn = canvas.getByRole('button', { name: /mark complete/i });
    const editBtn = canvas.getByRole('button', { name: /edit/i });
    const deleteBtn = canvas.getByTestId('delete');

    await expect(name).toBeInTheDocument();
    await expect(completeBtn).toBeInTheDocument();
    await expect(editBtn).toBeInTheDocument();
    await expect(deleteBtn).toBeInTheDocument();

    await userEvent.click(completeBtn);
    await expect(args.completeAction).toHaveBeenCalled();

    await userEvent.click(deleteBtn);
    await expect(args.deleteAction).toHaveBeenCalled();
  },
};

export const Completed: Story = {
  args: {
    isCompleted: true,
  },
  play: async ({ canvas }) => {
    const name = canvas.getByText(/review flashcards/i);

    await expect(name).toHaveClass('line-through');
  },
};

export const DueDate: Story = {
  args: {
    dueDate: '11/21/2026',
  },
  play: async ({ canvas }) => {
    const date = canvas.getByText(/nov 21, 2026/i);

    await expect(date).toBeInTheDocument();
  },
};

export const Priority: Story = {
  args: {
    dueDate: '11/21/2026',
    priority: 'low',
  },
  play: async ({ canvas }) => {
    const date = canvas.getByText(/nov 21, 2026/i);
    const priortiy = canvas.getByText(/priority - low/i);

    await expect(date).toBeInTheDocument();
    await expect(priortiy).toBeInTheDocument();
  },
};

export const Note: Story = {
  args: {
    dueDate: '11/21/2026',
    priority: 'low',
    note: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam sed magni accusantium amet. Voluptatibus reiciendis repellat nobis assumenda, consequuntur modi?`,
  },
  play: async ({ canvas }) => {
    const date = canvas.getByText(/nov 21, 2026/i);
    const priortiy = canvas.getByText(/priority - low/i);
    const note = canvas.getByText(/note/i);

    await expect(date).toBeInTheDocument();
    await expect(priortiy).toBeInTheDocument();
    await expect(note).toBeInTheDocument();
  },
};
