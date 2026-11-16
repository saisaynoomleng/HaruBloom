import { Bounded } from '@/components/shared/Bounded';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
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
  argTypes: {},
} satisfies Meta<typeof Bounded>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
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
