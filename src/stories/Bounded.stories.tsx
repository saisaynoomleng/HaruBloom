import { Bounded } from '@/components/shared/Bounded';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

const meta: Meta<typeof Bounded> = {
  title: 'Components/Shared/Bounded',
  component: Bounded,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      component: {
        description: 'Wrapper Element with predefined classes',
      },
    },
  },

  args: {},
  argTypes: {
    as: {
      control: false,
      description: 'Wrapper element type, default to SECTION',
    },
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },
    padding: {
      control: 'radio',
      options: ['none', 'sm', 'md', 'lg'],
      table: {
        type: {
          summary: 'Predefined padding classes',
          detail: `
          none: '',
          sm: 'px-4 md:px-6 lg:px-8',
          md: 'px-6 md:px-8 lg:px-10',
          lg: 'px-8 md:px-10 lg:px-12'
          `,
        },
      },
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'full'],
      table: {
        type: {
          summary: 'Maximum width of the wrapper',
          detail: `
          sm: 'max-w-4xl',
          md: 'max-w-7xl',
          full: 'max-w-none',
          `,
        },
      },
    },
    spacing: {
      control: 'radio',
      options: ['none', 'sm', 'md', 'lg'],
      table: {
        type: {
          summary: 'Vertical space between the children of the wrapper',
          detail: `
          sm: 'max-w-4xl',
          md: 'max-w-7xl',
          full: 'max-w-none',
          `,
        },
      },
    },
    isCentered: {
      control: 'boolean',
      description: 'Whether the wrapper is centered on the screen or not',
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
  args: {
    padding: 'sm',
    size: 'sm',
    isCentered: true,
  },

  render: (args) => (
    <Bounded {...args}>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem neque
        laboriosam vitae. Quaerat quo id adipisci fuga cum, architecto quos.
      </p>{' '}
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem neque
        laboriosam vitae. Quaerat quo id adipisci fuga cum, architecto quos.
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem neque
        laboriosam vitae. Quaerat quo id adipisci fuga cum, architecto quos.
      </p>
    </Bounded>
  ),
};

export const Main: Story = {
  args: {
    as: 'main',
    size: 'md',
    isCentered: true,
    spacing: 'md',
  },
  render: (args) => (
    <Bounded {...args}>
      <h1>HaruBloom</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem neque
        laboriosam vitae. Quaerat quo id adipisci fuga cum, architecto quos.
      </p>{' '}
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem neque
        laboriosam vitae. Quaerat quo id adipisci fuga cum, architecto quos.
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem neque
        laboriosam vitae. Quaerat quo id adipisci fuga cum, architecto quos.
      </p>
    </Bounded>
  ),
  play: async ({ canvas }) => {
    const p = canvas.getAllByRole('paragraph');
    const heading = canvas.getByRole('heading');
    const main = heading.parentElement;

    await expect(p).toHaveLength(3);
    await expect(heading).toBeInTheDocument();
    await expect(main).toBeInTheDocument();
    await expect(main?.tagName).toBe('MAIN');
  },
};
