import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { mockImageUrl } from '@/lib/data/storybookMockData';
import { ProfileImageForm } from './ProfileImageForm';

const meta: Meta<typeof ProfileImageForm> = {
  title: 'Forms/User/UserInfo',
  component: ProfileImageForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A form to update user image',
      },
    },
  },

  args: {
    className: 'min-w-100',
    action: fn(),

    imageUrl: mockImageUrl,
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

    imageUrl: {
      control: 'text',
      description: "User's imageUrl",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const submit = canvas.getByRole('button', { name: /update image/i });

    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      imageUrl: mockImageUrl,
    });
  },
};
