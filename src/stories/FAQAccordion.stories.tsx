import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { mockBlogCard, mockFAQAccordion } from '@/lib/data/storybookMockData';
import { FAQAccordion } from '@/components/shared/FAQAccordion';

const meta: Meta<typeof FAQAccordion> = {
  title: 'Components/Shared/FAQAccordion',
  component: FAQAccordion,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'To display Blog card on the website',
      },
    },
  },

  args: {
    className: 'w-75',
    faq: mockFAQAccordion,
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    faq: {
      control: false,
      description: 'FAQs data coming from Sanity Content Lake',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  //   play: async ({ canvas }) => {
  //     const category = canvas.getByText(/study tips/i);
  //     const minRead = canvas.getByText(/5 mins read/i);
  //     const date = canvas.getByText(/nov 16, 2026/i);
  //     const excerpt = canvas.getByTestId(/excerpt/i);
  //     const title = canvas.getByTestId(/title/i);
  //     const image = canvas.getByRole('img');
  //     const link = canvas.getByRole('link');

  //     await expect(category).toBeInTheDocument();
  //     await expect(title).toBeInTheDocument();
  //     await expect(minRead).toBeInTheDocument();
  //     await expect(date).toBeInTheDocument();
  //     await expect(excerpt).toBeInTheDocument();
  //     await expect(image).toBeInTheDocument();
  //     await expect(image).toHaveAttribute(
  //       'src',
  //       expect.stringContaining('cdn.sanity.io'),
  //     );
  //     await expect(link).toBeInTheDocument();
  //     await expect(link).toHaveAttribute(
  //       'href',
  //       expect.stringContaining('/blogs/'),
  //     );
  //   },
};
