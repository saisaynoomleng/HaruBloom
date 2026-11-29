import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ReportIssueForm } from '@/components/forms/user/ReportIssueForm';
import { expect, fn, screen } from 'storybook/test';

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

// export const FilledForm: Story = {
//   play: async ({ canvas, userEvent, args }) => {
//     const title = canvas.getByLabelText(/title/i);
//     const category = canvas.getByRole('combobox', { name: /category/i });
//     const body = canvas.getByLabelText(/description/i);
//     const submit = canvas.getByRole('button', { name: /request feature/i });

//     await userEvent.type(title, 'Add a pronunciation practice feature');
//     await userEvent.type(
//       body,
//       'I want to practice with pronunciation correctness',
//     );
//     await userEvent.click(category);
//     await userEvent.click(
//       screen.getByRole('option', { name: /ai chat & conversation/i }),
//     );
//     await userEvent.click(submit);

//     await expect(args.action).toHaveBeenCalledWith({
//       title: 'Add a pronunciation practice feature',
//       body: 'I want to practice with pronunciation correctness',
//       category: 'ai_chat_and_conversation',
//     });
//   },
// };
