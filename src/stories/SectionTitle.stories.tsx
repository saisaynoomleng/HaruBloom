import { SectionTitle } from '@/components/shared/SectionTitle';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof SectionTitle> = {
  title: 'Components/Shared/SectionTitle',
  component: SectionTitle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Section title on a web page',
      },
    },
  },

  args: {
    children: 'HaruBloom',
  },
  argTypes: {
    as: {
      control: 'radio',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      description: 'Heading element',
    },
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      table: {
        type: {
          summary: 'Predefined font-sizes of the title',
          detail: `
            sm: 'text-fs-500 md:text-fs-600 lg:text-fs-700',
            md: 'text-fs-600 md:text-fs-700 lg:text-fs-800',
            lg: 'text-fs-700 md:text-fs-800 lg:text-fs-900',
            `,
        },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Deafult: Story = {};

export const Heading4: Story = {
  args: { as: 'h4' },
  play: async ({ canvas }) => {
    const heading = canvas.getByText(/harubloom/i);

    await expect(heading).toBeInTheDocument();
    await expect(heading?.tagName).toBe('H4');
  },
};

export const Small: Story = {
  args: { size: 'sm' },
};

export const Medium: Story = {
  args: { size: 'md' },
};

export const Large: Story = {
  args: { size: 'lg' },
};
