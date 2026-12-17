import type { Preview } from '@storybook/nextjs-vite';

import '../src/app/globals.css';
import '@fontsource/patrick-hand-sc';
import '@fontsource/patrick-hand';
import '@fontsource-variable/archivo';
import '@fontsource/noto-serif-myanmar';

import { Toaster } from '../src/components/ui/sonner';
import { TooltipProvider } from '../src/components/ui/tooltip';

import './font.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    nextjs: {
      appDirectory: true,
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
        <Toaster richColors duration={3000} />
      </TooltipProvider>
    ),
  ],
};

export default preview;
