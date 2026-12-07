import { existsSync } from 'node:fs';

import js from '@eslint/js';
import i18next from 'eslint-plugin-i18next';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

const localConfigUrl = new URL('./eslint.local.mjs', import.meta.url);
const localConfig = existsSync(localConfigUrl) ? (await import(localConfigUrl.href)).default : [];

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.mjs'],
    languageOptions: {
      globals: { console: 'readonly', process: 'readonly', URL: 'readonly' },
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
      i18next,
    },
    languageOptions: {
      globals: {
        document: 'readonly',
        localStorage: 'readonly',
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      'react-refresh/only-export-components': ['error', { allowConstantExport: true }],
      'i18next/no-literal-string': [
        'error',
        {
          mode: 'jsx-only',
          callees: {
            exclude: [
              't',
              'label',
              'i18n(ext)?',
              'require',
              'addEventListener',
              'removeEventListener',
              'getElementById',
              'includes',
              'indexOf',
              'endsWith',
              'startsWith',
              'go',
              'routePath',
              'allowsAssistance',
            ],
          },
          'jsx-attributes': {
            exclude: [
              'className',
              'align',
              'footerPlacement',
              'motif',
              'justify',
              'as',
              'targetId',
              'position',
              'aria-current',
              'controls',
              'type',
              'tone',
              'variant',
              'forceColorScheme',
              'size',
              'titleSize',
              'descriptionSize',
              'visualPlacement',
              'actionsPlacement',
              'scene',
              'icon',
              'leadingIcon',
              'headingIcon',
              'trailingIcon',
              'href',
              'value',
              'name',
              'checkIconPosition',
              'key',
              'courseId',
              'options',
              'disabled',
              'onClick',
              'onChange',
              'onSave',
              'onCancel',
              'onComplete',
              'onSource',
              'onQuiz',
              'onEvent',
              'onClose',
              'preview',
            ],
          },
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              importNames: ['memo', 'useMemo', 'useCallback'],
              message: 'React Compiler handles memoization.',
            },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSAsExpression:not([typeAnnotation.typeName.name="const"])',
          message: 'Use narrowing or satisfies instead of type casts.',
        },
      ],
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: ['src/**/*.tsx'],
    rules: { 'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }] },
  },
  ...localConfig,
);
