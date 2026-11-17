import { Textbox } from '@/components/shared/Textbox';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof Textbox> = {
  title: 'Components/Shared/TypeBox',
  component: Textbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Textbox with box shadow',
      },
    },
  },

  args: {
    children: '3 Learning Modes',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    secondary: {
      control: 'boolean',
      description: 'Whether the component has the secondary box shadow',
    },

    children: {
      control: false,
      description: 'React Node',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const p = canvas.getByText(/3 learning modes/i);

    await expect(p).toBeInTheDocument();
  },
};

export const Secondary: Story = {
  args: {
    secondary: true,
  },
};
