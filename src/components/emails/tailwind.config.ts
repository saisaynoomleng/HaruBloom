import { pixelBasedPreset, type TailwindConfig } from 'react-email';

export default {
  darkMode: ['variant', '&:not(.light *)'],
  presets: [pixelBasedPreset],
  theme: {
    extend: {
      colors: {
        primary: '#f6bd60',
        secondary: '#6099f6',
        accent: '#ff7664',
        white: '#ffffff',
        black: '#1a1a1a',
      },
    },
  },
} satisfies TailwindConfig;
