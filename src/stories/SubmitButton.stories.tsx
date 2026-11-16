import { SubmitButton } from '@/components/shared/SubmitButton';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof SubmitButton> = {
  title: 'Components/Shared/SubmitButton',
  component: SubmitButton,
  tags: ['autodocs'],
  parameters: {
    // layout: 'centered',
    docs: {
      description: {
        component: 'Submit Button for forms',
      },
    },
  },

  args: {
    children: 'Submit',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    children: {
      control: false,
      description: 'React Node',
    },

    isPending: {
      control: 'boolean',
      description: 'Change UI depending on the form state',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const btn = canvas.getByText(/submit/i);

    await expect(btn).toBeInTheDocument();
    await expect(btn).toHaveAttribute('type', 'submit');
  },
};

export const Pending: Story = {
  args: {
    isPending: true,
  },
};
