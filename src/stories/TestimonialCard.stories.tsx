import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TestimonialCard } from '@/components/shared/TestimonialCard';
import { expect } from 'storybook/test';

const meta: Meta<typeof TestimonialCard> = {
  title: 'Components/Shared/TestimonialCard',
  component: TestimonialCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: "A card to display user's testimonials",
      },
    },
  },

  args: {
    userMedia: {
      src: '/avatar.svg',
      alt: 'avatar image',
    },

    media: {
      src: '/testimonial-stars.svg',
      alt: 'avatar image',
    },

    body: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis, quae autem? Repellendus, quidem blanditiis? Nisi cupiditate modi exercitationem fuga minus officiis adipisci libero repudiandae. Iste cupiditate laboriosam assumenda! Maxime perspiciatis neque fugiat est et enim porro, quisquam, quos mollitia aspernatur minima deleniti optio cum amet dolor exercitationem. Doloribus, dicta consequatur.',

    userName: 'John Doe',

    level: 'level 20',
  },

  argTypes: {
    userMedia: {
      control: 'object',
      table: {
        type: {
          summary: 'User profile photo',
          detail: `src: string; alt: string`,
        },
      },
    },

    media: {
      control: 'object',
      table: {
        type: {
          summary: 'Card decoration image',
          detail: `src: string; alt: string`,
        },
      },
    },

    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    body: {
      control: 'text',
      description: 'User testimonial text content',
    },

    userName: {
      control: 'text',
      description: 'Username',
    },

    level: {
      control: 'text',
      description: "User's current account level",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const userImage = canvas.getByTestId(/userimage/i);
    const body = canvas.getByTestId(/body/i);
    const userName = canvas.getByText(/john doe/i);
    const level = canvas.getByText(/level 20/i);

    await expect(userImage).toBeInTheDocument();
    await expect(userImage).toHaveAttribute('src', '/avatar.svg?w=3840&q=75');
    await expect(body).toBeInTheDocument();
    await expect(userName).toBeInTheDocument();
    await expect(level).toBeInTheDocument();
  },
};
