import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UserTodoListCard } from '@/components/user/UserTodoListCard';
import { expect } from 'storybook/test';

const meta: Meta<typeof UserTodoListCard> = {
  title: 'Components/User/UserTodoListCard',
  component: UserTodoListCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `User's Todo List that display a number of todos list`,
      },
    },
  },

  args: {
    className: 'min-w-100',
    name: 'learn english',
    total: 3,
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

    total: {
      control: 'number',
      description: 'A number of total tasks in the list',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByText(/learn english/i);
    const total = canvas.getByText(/3/i);

    await expect(name).toBeInTheDocument();
    await expect(total).toBeInTheDocument();
  },
};
