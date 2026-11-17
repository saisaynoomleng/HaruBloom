import { DesktopNav } from '@/components/shared/MainNav';
import { mockNavLinks } from '@/sanity/lib/data/storybookMockData';
import type { HEADER_QUERY_RESULT } from '@/sanity/lib/types';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<typeof DesktopNav> = {
  title: 'Components/Shared/DesktopNav',
  component: DesktopNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Main navigation menu for larger screen',
      },
    },
  },

  args: {
    menuLinks: mockNavLinks as NonNullable<HEADER_QUERY_RESULT>['navLinks'],
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// export const Default: Story = {};
