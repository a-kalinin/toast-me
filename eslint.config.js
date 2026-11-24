const babelParser = require('@babel/eslint-parser');

module.exports = [
  {
    ignores: ['coverage/**', 'dev/lib/**', 'lib/**', 'node_modules/**'],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        sourceType: 'module',
        ecmaVersion: 'latest',
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: {
            plugins: ['jsx', 'typescript'],
          },
        },
      },
      globals: {
        document: 'readonly',
        window: 'readonly',
        navigator: 'readonly',
        escape: 'readonly',
        unescape: 'readonly',
        alert: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        describe: 'readonly',
        before: 'readonly',
        it: 'readonly',
        expect: 'readonly',
        sinon: 'readonly',
      },
    },
    rules: {
      'linebreak-style': 'off',
      'no-console': 'off',
    },
  },
];
