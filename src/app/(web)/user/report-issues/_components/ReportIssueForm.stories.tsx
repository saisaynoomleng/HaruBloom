import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import { mockImageUpload } from '@/lib/data/storybookMockData';
import { ReportIssueForm } from './ReportIssueForm';

const meta: Meta<typeof ReportIssueForm> = {
  title: 'Forms/User/ReportIssue',
  component: ReportIssueForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Report Issue form that user can report a specific feature from this form',
      },
    },
  },

  args: {
    className: 'min-w-200',
    action: fn(),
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
    const submit = canvas.getByRole('button', { name: /report issue/i });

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
    const submit = canvas.getByRole('button', { name: /report issue/i });
    const image = canvas.getByLabelText(/upload an image/i);

    await userEvent.type(title, 'Summarize button not working');
    await userEvent.type(
      body,
      'Summarize button is getting error everytime i click',
    );
    await userEvent.click(category);
    await userEvent.click(
      screen.getByRole('option', { name: /ai chat & conversation/i }),
    );
    await userEvent.upload(image, mockImageUpload);
    await userEvent.click(submit);

    await expect(args.action).toHaveBeenCalledWith({
      title: 'Summarize button not working',
      body: 'Summarize button is getting error everytime i click',
      category: 'ai_chat_and_conversation',
      image: mockImageUpload,
    });
  },
};
