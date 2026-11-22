import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';

const meta: Meta<typeof UserDashboardHero> = {
  title: 'Components/User/DashboardHero',
  component: UserDashboardHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Display the title of the user dashboard page and give short explanation of what the page is for',
      },
    },
  },

  args: {
    title: 'Flashcards',
    eyebrow: 'Little things worth remembering.',
    body1:
      'Turn your conversations into something you can learn from. Create flashcards from your chats and keep the important ideas close at hand.',
    body2: `Review your flashcards, revisit concepts, and strengthen your understanding one card at a time. Keep the knowledge you've gained from every conversation.`,
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    title: {
      control: 'text',
      description: 'Title of the current page',
    },

    eyebrow: {
      control: 'text',
      description: 'Slogan of the page',
    },

    body1: {
      control: 'text',
      description: 'Brief explanation 1',
    },

    body2: {
      control: 'text',
      description: 'Brief explanation 2',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
