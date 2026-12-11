import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fireEvent, fn, screen } from 'storybook/test';
import { EditBloomTagForm } from '@/components/forms/user/tags/EditBloomTagForm';

const meta: Meta<typeof EditBloomTagForm> = {
  title: 'Forms/User/EditBloomTag',
  component: EditBloomTagForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Edit a Bloomtag form',
      },
    },
  },

  args: {
    className: 'min-w-200',
    action: fn(),
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    action: {
      control: false,
      description: 'Server action to be rendered',
    },

    tag: {
      control: false,
      description: 'Initial Tag data',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const newBtn = canvas.getByRole('button', {
      name: /edit/i,
    });

    await expect(newBtn).toBeInTheDocument();
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const newBtn = canvas.getByRole('button', {
      name: /new list/i,
    });

    await userEvent.click(newBtn);

    const name = screen.getByLabelText(/tag name/i);
    const color = screen.getByLabelText(/select color/i);
    const submit = screen.getByRole('button', {
      name: /create tag/i,
    });

    await expect(name).toBeInTheDocument();
    await expect(color).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();

    await userEvent.type(name, 'Grammar');

    fireEvent.change(color, {
      target: { value: '#1a1a1a' },
    });

    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      name: 'Grammar',
      colorCode: '#1a1a1a',
    });
  },
};
