import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UpdateUserInfoForm } from '@/components/forms/user/profile/UpdateUserInfoForm';
import { expect, fn } from 'storybook/test';
import { mockImageUrl } from '@/lib/data/storybookMockData';

const meta: Meta<typeof UpdateUserInfoForm> = {
  title: 'Forms/User/UpdateUserInfo',
  component: UpdateUserInfoForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A form to update user basic info such as image, username, and full name.',
      },
    },
  },

  args: {
    className: 'min-w-100',
    action: fn(),
    userInfo: {
      name: 'Sai',
      username: 'saileng',
      // imageUrl: mockImageUrl,
    },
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

    userInfo: {
      control: 'object',
      description: "User's Info",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const fullname = canvas.getByLabelText(/full name/i);
    const username = canvas.getByLabelText(/username/i);
    const submit = canvas.getByRole('button', { name: /save changes/i });

    await expect(fullname).toBeInTheDocument();
    await expect(username).toBeInTheDocument();

    await userEvent.clear(fullname);
    await userEvent.clear(username);
    await userEvent.type(username, 'superjohn');
    await userEvent.type(fullname, 'john doe');

    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      name: 'john doe',
      username: 'superjohn',
    });
  },
};
