import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Globally ignore build folders and configuration files you don't want linted
  { ignores: [
      'dist',
      'vite.config.ts',
      "**/.react-router/**",
    ]
  },
  {
    // Apply these settings to all TypeScript and React files
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // Apply recommended rules for React Hooks
      ...reactHooks.configs.recommended.rules,
      // Warn when component exports break Vite Fast Refresh capabilities
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
);
