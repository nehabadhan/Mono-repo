import { config } from '@repo/eslint-config/react-internal';
import tailwindcssPlugin from 'eslint-plugin-tailwindcss';
import reactPlugin from 'eslint-plugin-react';

export default [
  ...config,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      tailwindcss: tailwindcssPlugin,
      react: reactPlugin,
    },
    rules: {
      // Enforce the use of the custom color palette
      'tailwindcss/no-custom-classname': [
        'error',
        {
          // Allow only the custom color palette
          whitelist: [
            // Allow all utility classes that don't use arbitrary values
            '^(?!.*\\[).*$',
          ],
          // Specifically flag arbitrary color values
          blacklist: [
            // Flag arbitrary color values
            '^bg-\\[.*\\]$',
            '^text-\\[.*\\]$',
            '^border-\\[.*\\]$',
            '^fill-\\[.*\\]$',
            '^stroke-\\[.*\\]$',
            '^shadow-\\[.*\\]$',
            '^outline-\\[.*\\]$',
            '^ring-\\[.*\\]$',
            '^decoration-\\[.*\\]$',
            '^caret-\\[.*\\]$',
            '^accent-\\[.*\\]$',
            '^placeholder-\\[.*\\]$',
          ],
        },
      ],
      // Warn about inline styles which might contain arbitrary colors
      'react/forbid-dom-props': [
        'warn',
        {
          forbid: [
            {
              propName: 'style',
              message:
                'Avoid using inline styles. Use Tailwind classes from the approved color palette instead.',
            },
          ],
        },
      ],
    },
    settings: {
      tailwindcss: {
        // Point to the tailwind config
        config: './tailwind.config.ts',
      },
    },
  },
];
