module.exports = {
  root: true,

  extends: ['@metamask/eslint-config'],

  overrides: [
    {
      files: ['*.js', '*.cjs'],
      extends: ['@metamask/eslint-config-nodejs'],
    },

    {
      files: ['*.cjs'],
      parserOptions: {
        sourceType: 'script',
      },
    },

    {
      files: ['*.js'],
      parserOptions: {
        sourceType: 'module',
      },
    },

    {
      files: ['*.ts'],
      extends: ['@metamask/eslint-config-typescript'],
    },

    {
      files: ['*.test.ts'],
      extends: ['@metamask/eslint-config-jest'],
      rules: {
        // Jest globals are imported from `@jest/globals` in ES modules.
        '@typescript-eslint/no-shadow': ['error', { builtinGlobals: false }],
      },
    },
  ],

  ignorePatterns: ['!.eslintrc.cjs', '!.prettierrc.cjs', 'dist/'],

  rules: {
    'id-denylist': 'off',
  },
};
