const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: [
      'dist/*',
      'dist-spatial-panel/**',
      'android/**',
      'ios/**',
      '.expo/**',
      'native/**',
      'spatial-panel/**',
    ],
  },
  {
    rules: {
      'react/display-name': 'off',
    },
  },
]);
