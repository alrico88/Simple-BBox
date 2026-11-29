import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  {
    ignores: ['dist/**', 'node_modules/**'],
  },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      'arrow-parens': ['error', 'always'],
      'comma-dangle': ['error', 'always-multiline'],
      curly: 'error',
      eqeqeq: 'error',
      'no-console': 'warn',
      'prefer-const': 'error',
      quotes: ['error', 'single'],
      semi: 'error',
    },
  },
  {
    // Templates are Pug, which eslint-plugin-vue cannot parse, so template
    // usage of script setup bindings is invisible to these rules.
    files: ['**/*.vue'],
    rules: {
      'no-unused-vars': 'off',
      'vue/multi-word-component-names': 'off',
    },
  },
];
