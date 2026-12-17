import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import { FeatureRequestForm } from './FeatureRequestForm';
import { mockFormAction } from '@/lib/data/storybookMockData';

const meta: Meta<typeof FeatureRequestForm> = {
  title: 'Forms/User/FeatureRequest',
  component: FeatureRequestForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Feature Request form that user can request a specific feature from this form',
      },
    },
  },

  args: {
    className: 'w-200',
    action: mockFormAction,
  },

  argTypes: {
    className: {
      control: 'text',
      description: 'Additional TailwindCSS classes',
    },

    action: {
      control: false,
      description: 'Server action to be rendered',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const title = canvas.getByLabelText(/title/i);
    const category = canvas.getByRole('combobox', { name: /category/i });
    const body = canvas.getByLabelText(/description/i);
    const submit = canvas.getByRole('button', { name: /request feature/i });

    await expect(title).toBeInTheDocument();
    await expect(category).toBeInTheDocument();
    await expect(body).toBeInTheDocument();
    await expect(submit).toBeInTheDocument();
  },
};

export const FilledForm: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const title = canvas.getByLabelText(/title/i);
    const category = canvas.getByRole('combobox', { name: /category/i });
    const body = canvas.getByLabelText(/description/i);
    const submit = canvas.getByRole('button', { name: /request feature/i });

    await userEvent.type(title, 'Add a pronunciation practice feature');
    await userEvent.type(
      body,
      'I want to practice with pronunciation correctness',
    );
    await userEvent.click(category);
    await userEvent.click(
      screen.getByRole('option', { name: /ai chat & conversation/i }),
    );
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      title: 'Add a pronunciation practice feature',
      body: 'I want to practice with pronunciation correctness',
      category: 'ai_chat_and_conversation',
    });
  },
};
